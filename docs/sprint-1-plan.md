# Sprint 1 Plan

**Project:** Tawseel – Online Food Delivery Web App · **Team:** ORBA · **Section:** 101

## Sprint Information

**Sprint Number:** 1

**Duration:** 2 weeks (Weeks 3–4)

**Start Date:** 08/12/2026

**End Date:** 21/12/2026

**Team Capacity:** 20 hours (13–15 story points)

**Capacity calculation (planning poker estimates, Fibonacci scale):**

- Team size: 4 members · Sprint length: 2 weeks · 3 hours per member per week · Focus factor: 0.8

- Total capacity: 4 × 2 × 3 × 0.8 = 19.2 ≈ 20 hours

- 1 story point ≈ 1.5 hours, so capacity ≈ 13–15 story points

- First sprint, no velocity yet: we commit to **13 points** and measure our velocity for Sprint 2

## Sprint Goal

**"Users can sign up as a customer, restaurant owner or driver, verify their email, and log in and out of Tawseel, on a project the whole team can run and test."**

## Selected User Stories

| **Story**                              | **Points** | **Priority** | **Assigned to**                       |
|----------------------------------------|------------|--------------|---------------------------------------|
| Enabler: Project Setup & Configuration | 2          | Must-Have    | Whole Team                            |
| \#1: Sign Up and Verify Email          | 8          | Must-Have    | Mohammed (lead), Ahmad, Samer, Baseil |
| \#2: Login and Logout                  | 3          | Must-Have    | Mohammed (lead), Samer, Baseil        |
| **Total Selected**                     | **13**     |              | **within the 13–15 point capacity**   |

### Story: Project Setup & Configuration (enabler)

**Points:** 2

**Assigned to:** Whole Team

**Priority:** Must-Have

**Description:**

Set up the repository, the frontend and backend projects, the database and the CI pipeline, so every member can run Tawseel and every pull request is tested.

**Tasks:**

> ☐ Create the repository structure (client/, server/, docs/), branch rules and README setup instructions - Baseil (1 hour)
>
> ☐ Set up the React + Vite + Tailwind client and its folder structure - Samer (0.5 hour)
>
> ☐ Set up the Express server with Prisma and the PostgreSQL connection (local and Supabase) - Ahmad (0.5 hour)
>
> ☐ Prepare the test database used by the tests and the CI workflow - Ahmad (0.5 hour)
>
> ☐ Add the GitHub Actions CI workflow: install, lint, tests and build on every pull request - Baseil (1 hour)

**Acceptance Criteria:**

> ☐ All team members can run the project locally by following the README
>
> ☐ The database connection works locally and on Supabase
>
> ☐ Opening a pull request runs the CI workflow and it passes
>
> ☐ The GitHub project board, labels and the Sprint 1 milestone are ready

### Story \#1: Sign Up and Verify Email

**Points:** 8

**Assigned to:** Mohammed (lead), Ahmad, Samer, Baseil

**Priority:** Must-Have

**Description:**

As a new user (customer, restaurant owner or delivery driver), I want to create an account with my email and password and choose my account type, so that I can use Tawseel and see only my own data.

**Tasks:**

> ☐ Create the users table migration (name, email, password hash, role, phone, verification fields) - Ahmad (1 hour)
>
> ☐ Create the restaurants table, created empty when an owner signs up - Ahmad (0.5 hour)
>
> ☐ Implement the verify-email and resend-verification endpoints (link valid for 24 hours) - Ahmad (1 hour)
>
> ☐ Add demo accounts to the seed script - Ahmad (0.5 hour)
>
> ☐ Build the register endpoint: input validation, duplicate email check, password hashing - Mohammed (1.5 hours)
>
> ☐ Send the verification email with a one-time link - Mohammed (1.5 hours)
>
> ☐ Design the registration form with the three account types and field errors - Samer (1.5 hours)
>
> ☐ Build the verify-email page and the "verify your email" banner - Samer (1 hour)
>
> ☐ Write API tests for sign-up and email verification - Baseil (1.5 hours)
>
> ☐ Test the sign-up flow by hand on desktop and phone - Baseil (0.5 hour)

**Acceptance Criteria:**

1.  **Given** I'm on the sign-up page

> **When** I enter my name, a valid email and a password of at least 8 characters and choose my account type
>
> **Then** my account is created and I am logged in
>
> **And** I receive an email with a verification link

2.  **Given** I'm on the sign-up page

> **When** I enter an email that is already registered
>
> **Then** I see "هذا البريد مسجّل مسبقاً" (this email is already registered)
>
> **And** no account is created

3.  **Given** I'm on the sign-up page

> **When** I enter a password shorter than 8 characters
>
> **Then** I see "كلمة المرور يجب أن تكون 8 أحرف على الأقل" under the password field
>
> **And** the account is not created

4.  **Given** I choose "Restaurant owner"

> **When** I sign up
>
> **Then** I must enter my restaurant name
>
> **And** I am taken to my restaurant settings to complete its details

5.  **Given** I choose "Delivery driver"

> **When** I sign up
>
> **Then** a phone number is required
>
> **And** I can see orders only after an admin approves my account

6.  **Given** I received the verification email

> **When** I open its link within 24 hours
>
> **Then** I see "تم تأكيد إيميلك بنجاح" and my email is verified

7.  **Given** my email is not verified yet

> **When** I try to place an order
>
> **Then** I am asked to verify my email first
>
> **And** I can request a new verification link

### Story \#2: Login and Logout

**Points:** 3

**Assigned to:** Mohammed (lead), Samer, Baseil

**Priority:** Must-Have

**Description:**

As a registered user, I want to log in and log out, so that I can reach my own pages and keep my account safe.

**Tasks:**

> ☐ Build the login endpoint that returns a login token, and refuse suspended accounts - Mohammed (1 hour)
>
> ☐ Add the authentication and role checks for protected API routes - Mohammed (0.5 hour)
>
> ☐ Limit repeated failed logins on the same account - Mohammed (0.5 hour)
>
> ☐ Design the login form, logout, protected pages and the home page for each account type - Samer (1.5 hours)
>
> ☐ Write API tests for login, wrong password, suspended account and protected routes - Baseil (1 hour)

**Acceptance Criteria:**

1.  **Given** I have an account

> **When** I enter my correct email and password
>
> **Then** I am logged in and taken to my home page (customer: restaurant list, owner: orders dashboard, driver: available orders, admin: overview)

2.  **Given** I'm on the login page

> **When** I enter a wrong email or password
>
> **Then** I see "البريد أو كلمة المرور غير صحيحة" and stay on the page

3.  **Given** an admin suspended my account

> **When** I try to log in
>
> **Then** I see "تم إيقاف هذا الحساب، تواصل مع إدارة الموقع"

4.  **Given** I'm logged in

> **When** I click Logout
>
> **Then** I am logged out and my account pages are no longer available

5.  **Given** I'm not logged in

> **When** I open a page that needs an account
>
> **Then** I am taken to the login page

6.  **Given** I'm logged in as a customer

> **When** I open a restaurant owner's page
>
> **Then** I am taken back to my own home page

7.  **Given** someone keeps guessing the password of one account

> **When** they fail 10 times within 15 minutes
>
> **Then** they see "محاولات كثيرة، حاول مرة أخرى بعد قليل"
>
> **And** other users on the same network can still log in

## Task Assignments

**Mohammed Mattar (Scrum Master · Backend and authentication):**

- Register endpoint, verification email, login endpoint

- Authentication and role checks, limit on failed logins

**Estimated:** 5 hours

**Ahmad AlSaftawi (Database):**

- Database setup with Prisma (local and Supabase)

- Users and restaurants tables, email verification endpoints, seed data, test database for CI

**Estimated:** 4 hours

**Samer AboShomar (Product Owner · Frontend):**

- Client setup, registration form, verify-email page and banner

- Login form, logout, protected pages, home page per account type

- Accepts finished stories as Product Owner

**Estimated:** 4.5 hours

**Baseil Abo Nada (Integration, testing and documentation):**

- Repository structure, README, CI workflow

- API tests for sign-up, verification and login, manual testing

**Estimated:** 5 hours

**Total:** 18.5 hours (within the 20-hour capacity)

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

### Week 1 (Days 1–7: 08/12/2026 – 14/12/2026)

**Tuesday (08/12/2026):**

- Sprint planning meeting (1 hour)

- Set up development environments

- Start the Project Setup & Configuration story

**Wednesday (09/12/2026):**

- Daily standup (15 min)

- Finish the Project Setup story and the CI workflow

- Begin Story \#1: database tables and the register endpoint

**Friday (11/12/2026):**

- Daily standup (15 min)

- Registration form and verification email

- Progress on Story \#1

**Monday (14/12/2026):**

- Daily standup (15 min)

- Continue Story \#1: verify-email page and endpoints

- Start Story \#2: login endpoint

### Week 2 (Days 8–14: 15/12/2026 – 21/12/2026)

**Wednesday (16/12/2026):**

- Daily standup (15 min)

- Complete Story \#1 and its tests

- Complete Story \#2: login form, logout, protected pages

**Friday (18/12/2026):**

- Daily standup (15 min)

- Login tests and limit on failed logins

- Begin testing and bug fixing

**Monday (21/12/2026):**

- Daily standup (15 min)

- Final testing

- Sprint review preparation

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

**Date/Time:** 21/12/2026 (last day of the sprint)

**Attendees:** Team + Instructor

**Agenda:**

1.  Review sprint goal - Scrum Master (5 min)

2.  Demo completed features - Developers (30 min)

    - Project setup: running locally and the CI run on a pull request

    - Story \#1: sign up for each account type and email verification

    - Story \#2: login, logout and protected pages

3.  Review incomplete work - Team (5 min)

4.  Get feedback - Instructor (15 min)

5.  Discuss next sprint priorities - Product Owner (5 min)

## Sprint Retrospective Plan

**Date/Time:** 21/12/2026, after the sprint review

**Attendees:** Team only

**Format:**

1.  What went well?

2.  What didn't go well?

3.  What will we improve?

4.  Action items for Sprint 2

## Risks and Mitigation

**Risk 1: Team member unavailable**

- Mitigation: Pair programming, knowledge sharing, documented code

**Risk 2: Technical complexity higher than estimated (first time with React, Express and Prisma)**

- Mitigation: Ask for help early, reduce scope if needed

**Risk 3: Verification emails not delivered (email service setup)**

- Mitigation: Test the email service in the first week; in development the link is printed in the server console

**Risk 4: Time constraints (other courses, exams)**

- Mitigation: Communicate early, adjust workload, extend deadlines if needed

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

Sprint 1 will be successful if:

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
> ☐ Ready to start Sprint 2

## Notes

- Story \#3 (Reset Forgotten Password, 5 points) moved from Sprint 1 to Sprint 2, so this first sprint stays within capacity (13 points instead of 18 with the project setup).

- The points completed in this sprint become our first velocity, used to plan Sprint 2.

- Each story and the setup enabler is one GitHub Issue on the project board, in the Sprint 1 milestone, with labels (enhancement, must-have, sprint-1 and its area).

**Prepared by:** Samer AboShomar (Product Owner)

**Date:** 08/12/2026

**Reviewed by Team:** Mohammed Mattar, Ahmad AlSaftawi, Baseil Abo Nada

**Team Commitment:**

We commit to working together, communicating openly, supporting each other, and delivering our best work this sprint.

**Signatures:**

- Samer AboShomar - 08/12/2026

- Mohammed Mattar - 08/12/2026

- Ahmad AlSaftawi - 08/12/2026

- Baseil Abo Nada - 08/12/2026
