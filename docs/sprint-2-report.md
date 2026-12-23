# Sprint 2 Work Report

**Project:** Tawseel – Online Food Delivery Web App · **Team:** ORBA · **Section:** 101

## Sprint Information

**Sprint Number:** 2

**Sprint Dates:** 22/12/2026 – 04/01/2027 (2 weeks)

**Report Period:** Week 1 of the sprint, 22/12/2026 – 28/12/2026

**Report Date:** 28/12/2026

**Committed:** 13 story points (Stories \#3, \#4 and \#5), Story \#6 (3 points) as a stretch story

**Sprint Goal:**

**"Restaurant owners can manage their menu items, customers can browse the list of restaurants, and any user who forgot their password can reset it by email."**

## Sprint Progress (28/12/2026)

| **Story**                            | **Points** | **Tasks done** | **Status**                                      |
|--------------------------------------|------------|----------------|-------------------------------------------------|
| \#3: Reset Forgotten Password        | 5          | 6 of 6         | Done (merged and accepted by the Product Owner) |
| \#4: Manage Menu Items               | 5          | 2 of 5         | In progress (owner menu page)                   |
| \#5: Browse Restaurants              | 3          | 1 of 4         | In progress (restaurants list endpoint)         |
| Documentation (README and API notes) | –          | 0 of 1         | Planned for week 2                              |
| Stretch: \#6: View a Restaurant Menu | 3          | 0 of 3         | Not started, decision on 01/01/2027             |
| **Total committed**                  | **13**     | **9 of 16**    | **5 points done, 8 points left**                |

- Hours: **12.5 of 19** planned hours done (about 66%), 6.5 hours left for week 2.

- The work followed the planned order: database migrations first, then the API endpoints, then the pages.

- Story \#3 is in the Done column of the project board; Stories \#4 and \#5 are in the In Progress column.

## Daily Standup Meeting Minutes

Standups are held on Monday, Wednesday and Friday at 8:00 PM as a video call in the team WhatsApp group, 15 minutes maximum. The Scrum Master, Mohammed Mattar, runs the meeting and writes the minutes. Each member answers: what did I complete since the last standup, what will I work on next, and do I have any blockers.

### Standup 1 – Wednesday 23/12/2026

**Time:** 8:00 PM – 8:15 PM

**Attendees:** All 4 members

| **Member** | **Done since last standup**                                                              | **Next**                                     | **Blockers**                                                       |
|------------|------------------------------------------------------------------------------------------|----------------------------------------------|--------------------------------------------------------------------|
| Mohammed   | Sprint 2 planning meeting (22/12)                                                        | Forgot-password and reset-password endpoints | The new reset token fields were missing on his machine (Problem 1) |
| Ahmad      | Migrations: reset token fields in the users table and the menu items table               | Menu endpoints                               | None                                                               |
| Samer      | Updated the project board and the Sprint 2 milestone, merged the migrations pull request | Forgot-password and reset-password pages     | None                                                               |
| Baseil     | Reviewed the migrations pull request                                                     | Prepare the password reset tests             | How to test a link that expires after 30 minutes (Problem 3)       |

**Decisions:**

- The migrations are merged first; everyone pulls main before starting work each day.

- Mohammed runs the Prisma migration and client generation again after pulling main.

### Standup 2 – Friday 25/12/2026

**Time:** 8:00 PM – 8:15 PM

**Attendees:** All 4 members

| **Member** | **Done since last standup**                  | **Next**                                                | **Blockers**                                                     |
|------------|----------------------------------------------|---------------------------------------------------------|------------------------------------------------------------------|
| Mohammed   | Forgot-password and reset-password endpoints | Reset email through Brevo                               | The reset link opened localhost on the deployed site (Problem 2) |
| Ahmad      | Add and edit menu item endpoints             | Delete and availability endpoints, ownership check      | Edit and delete found the item by id only (Problem 5)            |
| Samer      | Forgot-password page                         | Reset-password page, then the owner menu page           | Less time this week (Problem 4)                                  |
| Baseil     | Test setup for the reset tests               | Write the reset API tests when the endpoints are merged | None                                                             |

**Decisions:**

- The reset link uses the site address from the server settings, not localhost.

- Every menu endpoint checks that the item belongs to the owner's restaurant.

- The team works on Saturday 26/12 and Sunday 27/12 to make up for the holiday.

### Standup 3 – Monday 28/12/2026

**Time:** 8:00 PM – 8:15 PM

**Attendees:** All 4 members

| **Member** | **Done since last standup**                                                        | **Next**                                                 | **Blockers** |
|------------|------------------------------------------------------------------------------------|----------------------------------------------------------|--------------|
| Mohammed   | Reset email; Story \#3 merged; started the restaurants list endpoint               | Finish the restaurants endpoint, then the menu API tests | None         |
| Ahmad      | Menu endpoints with the ownership check; demo restaurants in the seed script       | Review pull requests; ready to help with Story \#6       | None         |
| Samer      | Reset pages; tested Story \#3 by hand and accepted it; half of the owner menu page | Finish the owner menu page, then the restaurant cards    | None         |
| Baseil     | Password reset API tests (CI passes)                                               | Connect the menu page to the API                         | None         |

**Decisions:**

- Story \#3 is done: 5 of 13 points.

- Ahmad finished all his tasks, so he reviews the pull requests of week 2.

- The decision about the stretch Story \#6 stays on Friday 01/01/2027.

## Tasks Report

Dates are in 2026 unless the year is written. A date marked "plan" is the planned date of a task that is not finished yet. As in Sprint 1, Samer opened the pull requests on GitHub and merged them after another member reviewed them.

| **Task**                                          | **Story** | **Assigned to** | **Start**       | **End**         | **Status**  | **Hrs** |
|---------------------------------------------------|-----------|-----------------|-----------------|-----------------|-------------|---------|
| Reset token fields in the users table (migration) | \#3       | Ahmad           | 22/12           | 22/12           | Done        | 1       |
| Forgot-password endpoint                          | \#3       | Mohammed        | 23/12           | 23/12           | Done        | 1.5     |
| Reset-password endpoint                           | \#3       | Mohammed        | 23/12           | 24/12           | Done        | 1.5     |
| Reset email through Brevo                         | \#3       | Mohammed        | 25/12           | 25/12           | Done        | 0.5     |
| Forgot-password and reset-password pages          | \#3       | Samer           | 24/12           | 26/12           | Done        | 1.5     |
| API tests for password reset                      | \#3       | Baseil          | 26/12           | 27/12           | Done        | 1       |
| Menu items table (migration)                      | \#4       | Ahmad           | 22/12           | 22/12           | Done        | 1       |
| Menu endpoints with the ownership check           | \#4       | Ahmad           | 23/12           | 26/12           | Done        | 2.5     |
| Owner menu page                                   | \#4       | Samer           | 27/12           | 30/12 plan      | In progress | 2       |
| API tests for the menu endpoints                  | \#4       | Mohammed        | 29/12 plan      | 30/12 plan      | Planned     | 1       |
| Connect the menu page to the API                  | \#4       | Baseil          | 30/12 plan      | 30/12 plan      | Planned     | 1       |
| Demo restaurants in the seed script               | \#5       | Ahmad           | 28/12           | 28/12           | Done        | 0.5     |
| Restaurants list endpoint                         | \#5       | Mohammed        | 28/12           | 29/12 plan      | In progress | 1       |
| Restaurant cards on the home page                 | \#5       | Samer           | 30/12 plan      | 01/01/2027 plan | Planned     | 1.5     |
| API test and manual test of the list              | \#5       | Baseil          | 31/12 plan      | 01/01/2027 plan | Planned     | 1       |
| README and API notes for the new endpoints        | All       | Baseil          | 02/01/2027 plan | 03/01/2027 plan | Planned     | 0.5     |

### Hours by Member

| **Member**      | **Planned** | **Done** | **Remaining** |
|-----------------|-------------|----------|---------------|
| Mohammed Mattar | 5.5         | 4        | 1.5           |
| Ahmad AlSaftawi | 5           | 5        | 0             |
| Samer AboShomar | 5           | 2.5      | 2.5           |
| Baseil Abo Nada | 3.5         | 1        | 2.5           |
| **Total**       | **19**      | **12.5** | **6.5**       |

## Problems and Solutions

### Problem 1: The new database fields were missing on a member's machine (23/12)

Mohammed started the reset endpoints from an old copy of main, before the migrations pull request was merged, so the reset token fields did not exist in his database and the code failed.

**Proposed solutions:**

- Wait until the migrations are merged before starting the endpoints

- Add the fields again in his own branch

- Pull main, then run the Prisma migration and client generation again

**Used solution:** Mohammed pulled main and ran the migration again. The team agreed to pull main every day before starting work.

### Problem 2: The reset link opened localhost on the deployed site (25/12)

The first reset email sent from the deployed site had a link to localhost, so it did not open for real users.

**Proposed solutions:**

- Write the site address in the code

- Read the site address from the server settings

**Used solution:** The link is built from the site address in the server settings (CLIENT_URL, or the Railway domain automatically). Locally it stays localhost, so nothing is written in the code.

### Problem 3: Testing a link that expires after 30 minutes (23/12)

The acceptance criteria need a test for an expired link, but waiting 30 minutes in a test is not possible.

**Proposed solutions:**

- Wait 30 minutes and test by hand only

- Make the expiry time shorter in the tests

- Save a token with an expiry time in the past directly in the test database

**Used solution:** The test saves a token that is already expired and checks that the API refuses it with the message "الرابط غير صالح أو منتهي الصلاحية". A second test uses the same link twice to check that a used link is refused.

### Problem 4: Less time because of the holidays and exams (25/12)

Friday 25/12 was a holiday and some members had exams, so fewer hours were available in week 1.

**Proposed solutions:**

- Remove a story from the sprint

- Keep the 13 points and work on the weekend

- Move the stretch story to Sprint 3

**Used solution:** The team kept the 13 committed points and worked on Saturday 26/12 and Sunday 27/12. The decision about the stretch Story \#6 stays on 01/01/2027.

### Problem 5: Edit and delete found a menu item by its id only (25/12)

The first version of the edit and delete endpoints looked for the item by id only, so an owner who knew the id of another restaurant's item could change it.

**Proposed solutions:**

- Hide the buttons in the page for items of other restaurants

- Check in the API that the item belongs to the owner's restaurant

**Used solution:** Every edit and delete request checks in the API that the item belongs to the owner's restaurant; otherwise the item is not found. Mohammed adds tests for this case in week 2.

## Plan for Week 2 (29/12/2026 – 04/01/2027)

- Tuesday 29/12: finish the restaurants list endpoint; start the menu API tests

- Wednesday 30/12 (standup): finish the owner menu page, connect it to the API, complete Story \#4

- Friday 01/01/2027 (standup): restaurant cards and tests, complete Story \#5, decide about Story \#6

- Sunday 03/01/2027: README and API notes, final testing and review preparation

- Monday 04/01/2027 (standup): sprint review and retrospective

**Prepared by:** Samer AboShomar (Product Owner)

**Date:** 28/12/2026

**Reviewed by Team:** Mohammed Mattar, Ahmad AlSaftawi, Baseil Abo Nada
