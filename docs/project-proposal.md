# Project Proposal: Tawseel – Online Food Delivery Web App

**Team: ORBA · Section: 101 · Repository: https://github.com/SamerShomar/Tawseel-Project**

## 1. Project Overview

Tawseel is a web-based food delivery application that connects customers with local restaurants. Customers browse restaurant menus, add items to a cart, place an order (cash on delivery), and follow its status until it arrives. Restaurant owners get a simple dashboard to manage their menu and handle incoming orders, so the whole process happens in one place instead of phone calls and messages.

## 2. Problem Statement

Many small and medium restaurants still take delivery orders by phone calls or chat messages. The customer has to ask what is available, explain the order, give the address, and then wait without knowing what is happening with it.  
This causes real problems:

- Orders are written down by hand, so mistakes happen: wrong items, wrong address, forgotten notes.

- Restaurant staff are busy answering calls during rush hours, and calls get missed.

- Customers cannot see a clear menu with prices before ordering.

- Customers cannot check the status of their order without calling again.

The result is wasted time, wrong or lost orders, and unhappy customers and restaurant owners. Tawseel solves this with one simple system where the menu, the order, and the order status are all in the same place.

## 3. Target Users

**Primary User Type 1: Customer**

- **Description:** Anyone who orders food from restaurants, for example students and employees who want a quick meal without making phone calls.

- **Goals:** Find a restaurant, see the menu and prices, order quickly, and know the status of the order.

- **Pain Points:** Has to call or message to order. The menu is not always clear. Mistakes in the order. No way to follow the order after it is placed.

**Primary User Type 2: Restaurant Owner**

- **Description:** The owner or a staff member who prepares and manages the orders of one restaurant.

- **Goals:** Receive clear orders, keep the menu and prices up to date, and tell the customer the order status.

- **Pain Points:** Phone orders are easy to forget or write down wrong. Busy lines at rush hour. No record of previous orders.

**Secondary User Type 3: Delivery Driver (optional, not part of the MVP)**

- **Description:** The person who takes the ready order to the customer. In the first version the restaurant updates the delivery status itself.

- **Goals:** See which orders are ready for delivery and mark them as delivered.

## 4. Core Features (Must-Have for MVP)

**User Accounts (Sign up, Login, Forgot Password)**

- **Description:** Users create an account as a Customer or a Restaurant Owner, log in, log out, and reset a forgotten password using a link sent by email. The pages shown depend on the user's role.

- **User Benefit:** Orders and data are linked to the right person, and each user only sees what belongs to them.

**Browse Restaurants and Menus**

- **Description:** The customer sees a list of restaurants and opens one to view its menu items with description and price.

- **User Benefit:** The customer sees clearly what is available before ordering.

**Cart and Checkout**

- **Description:** The customer adds items to a cart, changes quantities, enters the delivery address and phone number, and places the order (cash on delivery).

- **User Benefit:** Ordering takes a few clicks, and the order details are always complete and clear.

**Order Tracking and History**

- **Description:** The customer sees the status of the current order (Pending, Accepted, Preparing, On the way, Delivered) and a list of previous orders.

- **User Benefit:** No need to call the restaurant to ask about the order.

**Restaurant Orders Dashboard**

- **Description:** The restaurant owner sees new orders, accepts or rejects them, and updates the status step by step until delivery.

- **User Benefit:** All orders are organized in one place, with no missed calls or lost notes.

**Menu Management**

- **Description:** The restaurant owner adds, edits, and deletes menu items, and sets the price and whether each item is available.

- **User Benefit:** The menu stays correct and up to date at any time.

## 5. Additional Features (Nice-to-Have)

- **Search and Filter -** Search restaurants by name and filter them by food category (burgers, pizza, sweets, etc.).

- **Ratings and Reviews -** The customer gives a star rating and a short comment for a restaurant after a delivered order.

- **Delivery Driver Account -** A third account type for drivers to see ready orders, take them, and mark them as delivered.

These will be implemented if time permits, only after the six core features work.

## 6. Technical Stack

**Frontend:**

- **Framework:** React (with Vite) — popular, well documented, and components fit repeated parts like menu cards and cart items.

- **Styling:** Tailwind CSS — fast styling and responsive layouts without writing a lot of CSS.

- **Additional Libraries:** React Router (pages and protected routes).

**Backend:**

- **Framework:** Node.js + Express — the same language (JavaScript) as the frontend, so every member can work on both sides.

- **API:** REST API with JSON (for example GET /restaurants, POST /orders).

- **Authentication:** JWT (keeps the user logged in) + bcrypt (hashes passwords). Password reset email with Nodemailer.

**Database:**

- **DBMS:** PostgreSQL — a relational database fits our data: users, restaurants, menu items, orders.

- **ORM:** Prisma — tables are defined in one schema file, easier than writing raw SQL.

**Development Tools:**

- **Version Control:** Git/GitHub — one branch per feature, and a pull request reviewed by another member before merging to main.

- **Project Management:** GitHub Projects (product backlog and sprint board: To Do / In Progress / Done).

- **Testing:** Jest + Supertest (API), React Testing Library (key components), aiming for 70% coverage.

- **CI/CD:** GitHub Actions — runs the tests on every pull request.

## 7. System Architecture

> User (browser)  
> │  
> ▼  
> Frontend: React app ──── HTTP + JSON, JWT on protected requests ────┐  
> ▼  
> Backend: Express REST API  
> (checks the token and the user's role,  
> applies the business rules)  
> │  
> ┌─────────────┴─────────────┐  
> ▼ ▼  
> Prisma ORM → PostgreSQL Email service  
> (users, restaurants, (password reset link)  
> menu_items, orders,  
> order_items)

- **Frontend:** The React app runs in the browser and shows the screens. It sends HTTP requests with JSON data to the API and attaches the JWT token for protected pages.

- **Backend API:** Express checks the token and the user's role (for example, only a restaurant owner can edit its menu), applies the business rules, and reads or writes data through Prisma.

- **Database:** PostgreSQL stores the main tables: users, restaurants, menu_items, orders, and order_items.

- **Email service:** When a user forgets the password, the backend sends a reset link by email.

- **Project structure:** The frontend and backend are two folders (client/ and server/) in the same GitHub repository. The app will be deployed on a free hosting service.

## 8. Project Timeline

- **Sprint 1 (Week 3-4):** Project setup (repository, folder structure, branch rules, GitHub Projects board, database schema) and authentication: sign up, login, logout, forgot / reset password, and user roles (Customer and Restaurant Owner).

- **Sprint 2 (Week 5-6):** Restaurant side: Menu Management (add, edit, delete items). Customer side: Browse Restaurants and Menus.

- **Sprint 3 (Week 7-8):** Cart and Checkout: add to cart, change quantities, enter delivery details, place the order and save it in the database.

- **Sprint 4 (Week 9-10):** Restaurant Orders Dashboard (accept, reject, update status) and Customer Order Tracking and History. The MVP (all 6 core features) is complete at the end of this sprint.

- **Sprint 5 (Week 11-12):** Integration testing and bug fixing, design and responsive layout improvements, reach 70% test coverage, and deploy a first version online. Nice-to-have features only if time permits (for example Search and Filter).

- **Sprint 6 (Week 13-14):** Final testing and presentation prep: final deployment, documentation (README, API docs, user guide), demo video, and presentation slides.

## 9. Success Criteria

The project will be considered successful if:

> ☐ All core features are implemented and working
>
> ☐ Users can complete primary workflows without errors
>
> ☐ Code is well-documented and maintainable
>
> ☐ Test coverage is at least 70%
>
> ☐ Application is responsive and user-friendly
>
> ☐ Security best practices are followed (hashed passwords, role checks on every protected API route, input validation)
>
> ☐ A customer can place an order, and the restaurant can see it, accept it, and update its status until it is delivered
>
> ☐ The app is deployed online and the demo works with at least 3 restaurants and their menus

## 10. Risks and Mitigation

**Risk 1: Team members are new to React, Node.js, or Prisma, so work may be slow at the start. (Likelihood: Medium · Impact: High)**

- **Mitigation:** Use Sprint 1 to learn the basics with small practice tasks, work in pairs on difficult parts, share useful tutorials, and ask the instructor early when stuck.

**Risk 2: Merge conflicts and broken code when four people change the same project. (Likelihood: Medium · Impact: Medium)**

- **Mitigation:** One branch per feature, small commits, a pull request reviewed by another member before merging to main, CI tests on every pull request, and pulling the latest main every day.

**Risk 3: Scope creep: adding too many extra features (online payment, maps, live tracking) and not finishing the MVP. (Likelihood: High · Impact: High)**

- **Mitigation:** The Product Owner keeps the backlog strict. Only the 6 core features first; nice-to-have features start only after the MVP works.

**Risk 4: The reset-password email or the deployment does not work close to the deadline. (Likelihood: Medium · Impact: Medium)**

- **Mitigation:** Test email sending early in Sprint 1 with a test email service, and deploy a first version in Sprint 5 instead of waiting for the last week.

## 11. Team Roles and Responsibilities

**Samer AboShomar - Product Owner:**

- Manages the product backlog

- Defines priorities

- Accepts completed work

- Development: customer screens in the frontend (Browse Restaurants, Cart and Checkout, Order Tracking)

**Mohammed Mattar - Scrum Master:**

- Facilitates Scrum ceremonies

- Removes blockers

- Tracks progress and makes sure the Git workflow (branches, pull requests) is followed

- Development: backend API and authentication (sign up, login, forgot password, roles)

**Ahmad AlSaftawi - Developer (Restaurant side and database):**

- Database design with Prisma

- Menu Management and Restaurant Orders Dashboard screens

- Their API endpoints

**Basil Ahmad Ibrahim Abu Nada - Developer (Frontend UI, integration and QA):**

- Responsive UI styling (Tailwind CSS)

- Cart and checkout state integration

- API integration testing and documentation

*\[Note: All members contribute to all areas and write tests for their own code; these are primary focuses. Every member codes in every sprint.\]*

## 12. Deliverables

- Working web application

- Source code on GitHub

- Documentation (README, API docs, user guide)

- Test suite

- Presentation slides

- Demo video

**Approved by Team:**

| **Name**        | **Date**   |
|-----------------|------------|
| Samer AboShomar | 27/11/2026 |
| Mohammed Mattar | 29/11/2026 |
| Ahmad AlSaftawi | 29/11/2026 |
| Baseil Abu Nada | 29/11/2026 |

**Instructor Approval:** E.Mustafa Swiasy **Date:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_
