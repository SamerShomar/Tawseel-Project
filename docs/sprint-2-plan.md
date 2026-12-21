# Sprint 2 Plan

**Project:** Tawseel – Online Food Delivery Web App · **Team:** ORBA · **Section:** 101

## Sprint Information

**Sprint Number:** 2

**Duration:** 2 weeks (Weeks 5–6)

**Start Date:** 22/12/2026

**End Date:** 04/01/2027

**Team Capacity:** 20 hours (13–15 story points)

**Capacity calculation (velocity from Sprint 1, planning poker estimates, Fibonacci scale):**

- Team size: 4 members · Sprint length: 2 weeks · 3 hours per member per week · Focus factor: 0.8

- Total capacity: 4 × 2 × 3 × 0.8 = 19.2 ≈ 20 hours

- 1 story point ≈ 1.5 hours, so capacity ≈ 13–15 story points

- Sprint 1 velocity: 13 points (Project Setup 2 + Story \#1 8 + Story \#2 3, all completed)

- We commit to **13 points**, the same as our velocity, and keep Story \#6 (3 points) as a stretch story

## Sprint Goal

**"Restaurant owners can manage their menu items, customers can browse the list of restaurants, and any user who forgot their password can reset it by email."**

## Selected User Stories

| **Story**                            | **Points** | **Priority** | **Assigned to**                                  |
|--------------------------------------|------------|--------------|--------------------------------------------------|
| \#3: Reset Forgotten Password        | 5          | Must-Have    | Mohammed (lead), Ahmad, Samer, Baseil            |
| \#4: Manage Menu Items               | 5          | Must-Have    | Ahmad (lead), Samer, Baseil, Mohammed            |
| \#5: Browse Restaurants              | 3          | Must-Have    | Samer (lead), Mohammed, Ahmad, Baseil            |
| **Total Selected**                   | **13**     |              | **within the 13–15 point capacity**              |
| Stretch: \#6: View a Restaurant Menu | 3          | Must-Have    | Mohammed, Samer, Baseil (after \#3, \#4 and \#5) |

### Story \#3: Reset Forgotten Password

**Points:** 5

**Assigned to:** Mohammed (lead), Ahmad, Samer, Baseil

**Priority:** Must-Have

**Description:**

As a user who forgot my password, I want to reset it using a link sent to my email, so that I can get back into my account without asking anyone for help.

**Tasks:**

> ☐ Add the reset token fields (hashed token and expiry time) to the users table (migration) - Ahmad (1 hour)
>
> ☐ Build the forgot-password endpoint: the same answer for every email, a one-time token valid for 30 minutes - Mohammed (1.5 hours)
>
> ☐ Build the reset-password endpoint: check the token, validate and hash the new password, then clear the token - Mohammed (1.5 hours)
>
> ☐ Send the reset email with the link through the email service (Brevo) - Mohammed (0.5 hour)
>
> ☐ Design the forgot-password and reset-password pages and the "نسيت كلمة المرور؟" link on the login page - Samer (1.5 hours)
>
> ☐ Write API tests for a registered and an unknown email, and a valid, expired and used link - Baseil (1 hour)

**Acceptance Criteria:**

1.  **Given** I'm on the login page

> **When** I click "نسيت كلمة المرور؟"
>
> **Then** I see a form asking for my email

2.  **Given** I submit my registered email

> **When** I check my inbox within 5 minutes
>
> **Then** I find an email with a reset link

3.  **Given** I submit an email that is not registered

> **When** the form is sent
>
> **Then** I see the same message "إذا كان البريد مسجلاً، فستصلك رسالة لإعادة تعيين كلمة المرور"
>
> **And** the site does not reveal which emails exist

4.  **Given** I opened the reset link

> **When** I enter a new password of at least 8 characters and confirm it
>
> **Then** I see "تم تغيير كلمة المرور، يمكنك تسجيل الدخول الآن"
>
> **And** I can log in with the new password

5.  **Given** I opened the reset link

> **When** the two passwords do not match
>
> **Then** I see "كلمتا المرور غير متطابقتين" and nothing changes

6.  **Given** a reset link is older than 30 minutes or was already used

> **When** I open it and submit a new password
>
> **Then** I see "الرابط غير صالح أو منتهي الصلاحية"

### Story \#4: Manage Menu Items

**Points:** 5

**Assigned to:** Ahmad (lead), Samer, Baseil, Mohammed

**Priority:** Must-Have

**Description:**

As a restaurant owner, I want to add, edit and delete menu items and mark them available or unavailable, so that customers always see my correct menu and prices.

**Tasks:**

> ☐ Create the menu items table (name, description, section, price, photo, available) migration - Ahmad (1 hour)
>
> ☐ Build the menu endpoints: add, edit, delete and switch available or unavailable, only for the owner of the restaurant - Ahmad (2.5 hours)
>
> ☐ Design the menu page of the owner dashboard: items list, add and edit form, delete with confirmation, availability switch - Samer (2 hours)
>
> ☐ Connect the menu page to the API, with error messages and loading states - Baseil (1 hour)
>
> ☐ Write API tests for add, edit, delete, an invalid name or price, and refusal for a customer or another owner - Mohammed (1 hour)

**Acceptance Criteria:**

1.  **Given** I'm on the menu page of my dashboard

> **When** I add an item with a name and a price greater than 0 (description, section and photo are optional)
>
> **Then** the item appears in my menu and customers can see it

2.  **Given** I'm adding or editing an item

> **When** the name is shorter than 2 characters or the price is 0 or less
>
> **Then** I see "اسم الصنف قصير جداً" or "السعر يجب أن يكون أكبر من صفر"
>
> **And** the item is not saved

3.  **Given** an item is in my menu

> **When** I change its name, price or description and save
>
> **Then** customers see the new values

4.  **Given** an item is in my menu

> **When** I click Delete and confirm
>
> **Then** the item is removed (if I cancel the confirmation, it stays)

5.  **Given** an item is available

> **When** I switch it to unavailable
>
> **Then** it disappears from the menu customers see and cannot be ordered
>
> **And** switching it back makes it appear again

### Story \#5: Browse Restaurants

**Points:** 3

**Assigned to:** Samer (lead), Mohammed, Ahmad, Baseil

**Priority:** Must-Have

**Description:**

As a customer, I want to see a list of restaurants, so that I can choose where to order from.

**Tasks:**

> ☐ Add demo restaurants with their menus to the seed script - Ahmad (0.5 hour)
>
> ☐ Build the restaurants list endpoint, without restaurants hidden by an admin or whose owner has not verified their email - Mohammed (1 hour)
>
> ☐ Design the restaurant cards on the home page (photo, name, category, description, area) and the empty message - Samer (1.5 hours)
>
> ☐ Write an API test for the list and test the page by hand on desktop and phone - Baseil (1 hour)

**Acceptance Criteria:**

1.  **Given** I open the home page (logged in or not)

> **When** the restaurant list loads
>
> **Then** I see each restaurant with its photo, name, food category, short description and area

2.  **Given** I see the restaurant list

> **When** I click a restaurant
>
> **Then** its menu page opens

3.  **Given** an admin hid a restaurant, or its owner has not verified their email

> **When** I open the list
>
> **Then** that restaurant is not shown

4.  **Given** no restaurant matches what I chose

> **When** the list loads
>
> **Then** I see "ما في مطاعم مطابقة"

### Story \#6: View a Restaurant Menu (stretch)

**Points:** 3

**Assigned to:** Mohammed, Samer, Baseil

**Priority:** Must-Have

**Description:**

As a customer, I want to open a restaurant and see its menu items with description and price, so that I know what is available before I order.

**Tasks:**

> ☐ Build the endpoint that returns one restaurant with its available menu items - Mohammed (1 hour)
>
> ☐ Design the restaurant menu page with section tabs and the empty message - Samer (2 hours)
>
> ☐ Write API tests for the menu and test the page by hand - Baseil (1 hour)

**Acceptance Criteria:**

1.  **Given** I opened a restaurant

> **When** the page loads
>
> **Then** I see its items grouped in sections, each with name, description, price and photo

2.  **Given** the menu has more than one section

> **When** I tap a section tab
>
> **Then** the page scrolls to that section and its tab is highlighted

3.  **Given** an item is marked unavailable by the owner

> **When** I look at the menu
>
> **Then** the item is not shown, so it cannot be added to the cart

4.  **Given** the restaurant has no items yet

> **When** the page loads
>
> **Then** I see "القائمة فارغة حالياً"

## Task Assignments

**Mohammed Mattar (Scrum Master · Backend and authentication):**

- Forgot-password and reset-password endpoints, reset email

- Restaurants list endpoint, API tests for the menu endpoints

**Estimated:** 5.5 hours

**Ahmad AlSaftawi (Database):**

- Reset token fields and menu items table migrations

- Menu endpoints, demo restaurants in the seed script

**Estimated:** 5 hours

**Samer AboShomar (Product Owner · Frontend):**

- Forgot-password and reset-password pages

- Owner menu page, restaurant cards on the home page

- Accepts finished stories as Product Owner

**Estimated:** 5 hours

**Baseil Abo Nada (Integration, testing and documentation):**

- Connect the menu page to the API

- API tests for password reset and the restaurant list, manual testing

- Update the README and the API notes for the new endpoints (0.5 hour)

**Estimated:** 3.5 hours

**Total:** 19 hours (within the 20-hour capacity). Story \#6 adds 4 hours only if the committed stories are done early.

## Definition of Done

A story is considered done when:

> ☐ All tasks completed
>
> ☐ Code follows team standards (the linter passes in CI)
>
> ☐ All acceptance criteria met
>
> ☐ Unit tests written and passing (minimum 70% coverage)
>
> ☐ Integration tests pass
>
> ☐ Code reviewed by at least one team member
>
> ☐ Pull request approved
>
> ☐ Merged to main branch
>
> ☐ Manually tested by Product Owner
>
> ☐ No critical bugs
>
> ☐ Documentation updated (if needed)

## Sprint Schedule

### Week 1 (Days 1–7: 22/12/2026 – 28/12/2026)

**Tuesday (22/12/2026):**

- Sprint planning meeting (1 hour)

- Update the project board and the Sprint 2 milestone

- Start the database migrations: reset token fields and menu items table

**Wednesday (23/12/2026):**

- Daily standup (15 min)

- Begin Story \#3: forgot-password and reset-password endpoints

- Begin Story \#4: menu endpoints

**Friday (25/12/2026):**

- Daily standup (15 min)

- Reset email and the forgot-password and reset-password pages

- Owner menu page

**Monday (28/12/2026):**

- Daily standup (15 min)

- Complete Story \#3 and its tests

- Begin Story \#5: restaurants list endpoint and demo data

### Week 2 (Days 8–14: 29/12/2026 – 04/01/2027)

**Wednesday (30/12/2026):**

- Daily standup (15 min)

- Connect the menu page to the API and complete Story \#4 and its tests

- Restaurant cards on the home page

**Friday (01/01/2027):**

- Daily standup (15 min)

- Complete Story \#5 and its tests

- Decide whether to start the stretch Story \#6

**Sunday (03/01/2027):**

- Final testing and bug fixing

- Sprint review preparation

**Monday (04/01/2027):**

- Daily standup (15 min)

- Sprint review meeting (1 hour)

- Sprint retrospective (45 min)

## Daily Standup Schedule

**Time:** 8:00 PM

**Days:** Monday, Wednesday, Friday

**Duration:** 15 minutes maximum

**Location:** Team WhatsApp group (video call)

**Format:**

Each member answers:

1.  What did I complete since last standup?

2.  What will I work on next?

3.  Any blockers or help needed?

## Sprint Review Plan

**Date/Time:** 04/01/2027 (last day of the sprint)

**Attendees:** Team + Instructor

**Agenda:**

1.  Review sprint goal - Scrum Master (5 min)

2.  Demo completed features - Developers (30 min)

    - Story \#3: reset a password with the link sent by email

    - Story \#4: add, edit and delete a menu item and switch it to unavailable as an owner

    - Story \#5: the restaurant list as a customer (and Story \#6 if it is done)

3.  Review incomplete work - Team (5 min)

4.  Get feedback - Instructor (15 min)

5.  Discuss next sprint priorities - Product Owner (5 min)

## Sprint Retrospective Plan

**Date/Time:** 04/01/2027, after the sprint review

**Attendees:** Team only

**Format:**

1.  What went well?

2.  What didn't go well?

3.  What will we improve?

4.  Action items for Sprint 3

## Risks and Mitigation

**Risk 1: Less time because of the holidays (25/12 and 01/01) and exams**

- Mitigation: Communicate early, keep the commitment at 13 points, move the stretch story to Sprint 3

**Risk 2: Several members change the same files (database schema, routes)**

- Mitigation: Small pull requests, pull main every day, merge the database migrations first

**Risk 3: A restaurant owner can change the menu of another restaurant**

- Mitigation: Ownership check on every menu endpoint, covered by tests that must pass before merging

**Risk 4: Reset emails not delivered**

- Mitigation: Use the email service that already works from Sprint 1 (Brevo); in development the link is printed in the server console

**Risk 5: The free Supabase database pauses after 7 days without activity**

- Mitigation: Use the site regularly and restore the project from the dashboard if it pauses; the seed script recreates the demo data

## Communication Plan

**Daily:**

- Check WhatsApp group

- Update progress on GitHub

- Move cards on project board

**Monday/Wednesday/Friday:**

- 15-minute standup

**As Needed:**

- Technical discussions on GitHub issues

- Pair programming sessions

- Code review

**Weekly:**

- Sprint ceremonies (planning, review, retro)

## Success Metrics

Sprint 2 will be successful if:

> ☐ Sprint goal achieved
>
> ☐ All selected stories completed (13 points)
>
> ☐ All acceptance criteria met
>
> ☐ Working software demonstrated
>
> ☐ No major bugs
>
> ☐ Good code quality (reviews passed)
>
> ☐ Test coverage ≥ 70%
>
> ☐ Team learned and improved
>
> ☐ Ready to start Sprint 3

## Notes

- Sprint 1 velocity was 13 points (all committed work was completed), so this sprint commits to the same 13 points.

- Story \#3 (Reset Forgotten Password, 5 points) moved from Sprint 1, as written in the Sprint 1 plan notes, and is the first story of this sprint.

- The backlog planned Stories \#4, \#5 and \#6 for Sprint 2. With Story \#3 that would be 16 points, above our capacity, so Story \#6 (3 points) is a stretch story. It starts only after \#3, \#4 and \#5 are done; if it is not finished it moves to the top of Sprint 3.

- Story \#5 links each restaurant to its menu page; the content of that page is Story \#6.

- A story that is not done at the end of the sprint goes back to the top of the backlog and is not counted in the velocity.

- Each story is one GitHub Issue on the project board, in the Sprint 2 milestone: Story \#3 is Issue \#39, Story \#4 is \#40, Story \#5 is \#41 and Story \#6 is \#42.

**Prepared by:** Mohammed Mattar (Scrum Master)

**Date:** 22/12/2026

**Reviewed by Team:** Samer AboShomar, Ahmad AlSaftawi, Baseil Abo Nada

**Team Commitment:**

We commit to working together, communicating openly, supporting each other, and delivering our best work this sprint.

**Signatures:**

- Samer AboShomar - 22/12/2026

- Mohammed Mattar - 22/12/2026

- Ahmad AlSaftawi - 22/12/2026

- Baseil Abo Nada - 22/12/2026
