// One-off setup of the GitHub project board (columns, cards and visibility).
const token = process.env.PROJECT_TOKEN
if (!token) throw new Error('PROJECT_TOKEN secret is missing')
const OWNER = 'SamerShomar', REPO = 'Tawseel-Project'
async function gql(query, variables = {}) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  const json = await res.json()
  if (json.errors) throw new Error(JSON.stringify(json.errors))
  return json.data
}
const { user } = await gql(`query($login:String!){ user(login:$login){ projectsV2(first:20){ nodes{ id number title } } } }`, { login: OWNER })
const projects = user.projectsV2.nodes
console.log('Projects:', projects.map((p) => `${p.number} ${p.title}`).join(' | '))
const project = projects.find((p) => /tawseel/i.test(p.title))
if (!project) throw new Error('No project with "Tawseel" in its title')
console.log('Using project', project.number, project.title)

const columns = [
  ['Backlog', 'GRAY', 'All identified user stories'],
  ['Sprint Backlog / To Do', 'BLUE', 'Stories selected for current sprint'],
  ['In Progress', 'YELLOW', 'Actively being worked on'],
  ['Review', 'PURPLE', 'Code review in progress'],
  ['Done', 'GREEN', 'Completed and accepted'],
]
const fieldQuery = `query($id:ID!){ node(id:$id){ ... on ProjectV2 { field(name:"Status"){ ... on ProjectV2SingleSelectField { id options{ id name } } } } } }`
let field = (await gql(fieldQuery, { id: project.id })).node.field
await gql(`mutation($f:ID!,$o:[ProjectV2SingleSelectFieldOptionInput!]){ updateProjectV2Field(input:{ fieldId:$f, singleSelectOptions:$o }){ clientMutationId } }`, {
  f: field.id, o: columns.map(([name, color, description]) => ({ name, color, description })),
})
field = (await gql(fieldQuery, { id: project.id })).node.field
const opt = Object.fromEntries(field.options.map((o) => [o.name, o.id]))
console.log('Columns:', field.options.map((o) => o.name).join(' | '))

const { repository } = await gql(`query($o:String!,$r:String!){ repository(owner:$o,name:$r){ id issues(first:100, states:[OPEN,CLOSED]){ nodes{ id number title } } } }`, { o: OWNER, r: REPO })
const issues = repository.issues.nodes.filter((i) => i.number >= 36 && i.number <= 56)
const items = (await gql(`query($id:ID!){ node(id:$id){ ... on ProjectV2 { items(first:100){ nodes{ id content{ ... on Issue { number } ... on DraftIssue { title } } } } } } }`, { id: project.id })).node.items.nodes
const itemByNumber = Object.fromEntries(items.filter((i) => i.content && i.content.number).map((i) => [i.content.number, i.id]))
for (const extra of items.filter((i) => !i.content || !i.content.number || i.content.number < 36 || i.content.number > 56)) {
  await gql(`mutation($p:ID!,$i:ID!){ deleteProjectV2Item(input:{ projectId:$p, itemId:$i }){ deletedItemId } }`, { p: project.id, i: extra.id })
  console.log('Removed extra card', JSON.stringify(extra.content))
}
for (const issue of issues.sort((a, b) => a.number - b.number)) {
  let itemId = itemByNumber[issue.number]
  if (!itemId) {
    itemId = (await gql(`mutation($p:ID!,$c:ID!){ addProjectV2ItemById(input:{ projectId:$p, contentId:$c }){ item{ id } } }`, { p: project.id, c: issue.id })).addProjectV2ItemById.item.id
  }
  const status = issue.number <= 38 ? 'Sprint Backlog / To Do' : 'Backlog'
  await gql(`mutation($p:ID!,$i:ID!,$f:ID!,$v:String!){ updateProjectV2ItemFieldValue(input:{ projectId:$p, itemId:$i, fieldId:$f, value:{ singleSelectOptionId:$v } }){ clientMutationId } }`, { p: project.id, i: itemId, f: field.id, v: opt[status] })
  console.log(`#${issue.number} -> ${status}`)
}
await gql(`mutation($p:ID!){ updateProjectV2(input:{ projectId:$p, public:true }){ projectV2{ public } } }`, { p: project.id })
try {
  await gql(`mutation($p:ID!,$r:ID!){ linkProjectV2ToRepository(input:{ projectId:$p, repositoryId:$r }){ clientMutationId } }`, { p: project.id, r: repository.id })
} catch (e) { console.log('Link to repository:', e.message) }
console.log('Done: project is public and linked to the repository')
