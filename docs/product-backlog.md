# Tawseel – User Stories & Feature List

(Product Backlog)

Team ORBA · Section 101 · Dec 1, 2026 · Ahmed Safatwi

**Project:** Tawseel – Online Food Delivery Web App · **Repository:** Tawseel-Project

| **Team member**              | **Student ID** | **Scrum role** |
|------------------------------|----------------|----------------|
| Samer AboShomar              | 120222561      | Product Owner  |
| Mohammed Mattar              | 120223209      | Scrum Master   |
| Ahmad AlSaftawi              | 120221204      | Developer      |
| Basil Ahmad Ibrahim Abu Nada | 120223255      | Developer      |

## Backlog Summary and User Types

The Tawseel backlog has 20 user stories worth 93 story points: 13 Must-Have stories for the MVP, 4 Should-Have and 3 Nice-to-Have. Points use the Fibonacci scale (1, 2, 3, 5, 8, 13) and were confirmed with planning poker; no story is larger than 8 points, so each fits inside one sprint. Every story is one GitHub Issue on the project board.

| **Priority** | **Stories** | **Story points** | **Planned sprint**             | **Status**  |
|--------------|-------------|------------------|--------------------------------|-------------|
| Must-Have    | 13          | 64               | Sprints 1–5                    | Done        |
| Should-Have  | 4           | 18               | Sprints 5–6                    | Done        |
| Nice-to-Have | 3           | 11               | Sprint 6, only if time permits | Not started |
| Total        | 20          | 93               |                                |             |

### User Types

1.  **Customer (Primary).** Anyone who orders food, for example a student or an employee. Main needs: browse menus, order in a few clicks, and know the status of the order without calling.

2.  **Restaurant Owner (Primary).** The owner or staff member who runs one restaurant. Main needs: keep the menu and prices up to date, receive clear orders, accept or reject them, and prepare them.

3.  **Delivery Driver (Primary).** Takes accepted orders, picks them up from the restaurant and delivers them to the customer. A driver account needs admin approval before it can see orders.

4.  **Admin (Secondary).** Runs the site: approves drivers, suspends users who break the rules, hides restaurants, and follows the site statistics.

## Feature List

Tawseel has 7 core features for the MVP and 6 additional features; each one is broken into small user stories that fit inside a sprint.

| **Feature**                                                             | **Type**   | **User stories** | **Priority** | **Status**  |
|-------------------------------------------------------------------------|------------|------------------|--------------|-------------|
| 1\. User Accounts (sign up, email verification, login, forgot password) | Core       | \#1, \#2, \#3    | Must-Have    | Done        |
| 2\. Menu Management (Restaurant Owner)                                  | Core       | \#4              | Must-Have    | Done        |
| 3\. Browse Restaurants and Menus                                        | Core       | \#5, \#6         | Must-Have    | Done        |
| 4\. Cart and Checkout                                                   | Core       | \#7, \#8         | Must-Have    | Done        |
| 5\. Restaurant Orders Dashboard                                         | Core       | \#9, \#10        | Must-Have    | Done        |
| 6\. Order Tracking and History                                          | Core       | \#11, \#12       | Must-Have    | Done        |
| 7\. Delivery Driver Account                                             | Core       | \#13             | Must-Have    | Done        |
| Responsive Design                                                       | Additional | \#14             | Should-Have  | Done        |
| Search and Filter                                                       | Additional | \#15             | Should-Have  | Done        |
| Admin Panel                                                             | Additional | \#16, \#17       | Should-Have  | Done        |
| Order Cancellation                                                      | Additional | \#18             | Nice-to-Have | Not started |
| Restaurant Open / Closed                                                | Additional | \#19             | Nice-to-Have | Not started |
| Ratings and Reviews                                                     | Additional | \#20             | Nice-to-Have | Not started |

## Must-Have Stories (Priority 1)

These 13 stories (64 points) deliver the MVP: a customer places an order, the restaurant accepts and prepares it, and a driver delivers it.

### Authentication and User Management

#### Story \#1: Sign Up and Verify Email (8 points)

**As** a new user (customer, restaurant owner or delivery driver)

**I want** to create an account with my email and password and choose my account type

**So that** I can use Tawseel and see only my own data

**Priority:** Must-Have · **Estimated Points:** 8 · **Sprint:** 1 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-1, frontend, backend, database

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

**Dependencies:** Email service configured; Users table created

#### Story \#2: Login and Logout (3 points)

**As** a registered user

**I want** to log in and log out

**So that** I can reach my own pages and keep my account safe

**Priority:** Must-Have · **Estimated Points:** 3 · **Sprint:** 1 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-1, frontend, backend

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

**Dependencies:** Story \#1 (accounts exist)

#### Story \#3: Reset Forgotten Password (5 points)

**As** a user who forgot my password

**I want** to reset it using a link sent to my email

**So that** I can get back into my account without asking anyone for help

**Priority:** Must-Have · **Estimated Points:** 5 · **Sprint:** 1 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-1, frontend, backend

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

**Dependencies:** Story \#1; Email service configured

### Restaurant Menu

#### Story \#4: Manage Menu Items (5 points)

**As** a restaurant owner

**I want** to add, edit and delete menu items and mark them available or unavailable

**So that** customers always see my correct menu and prices

**Priority:** Must-Have · **Estimated Points:** 5 · **Sprint:** 2 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-2, frontend, backend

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

**Dependencies:** Story \#1 (restaurant owner account)

### Browsing

#### Story \#5: Browse Restaurants (3 points)

**As** a customer

**I want** to see a list of restaurants

**So that** I can choose where to order from

**Priority:** Must-Have · **Estimated Points:** 3 · **Sprint:** 2 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-2, frontend, backend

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

**Dependencies:** Story \#4 (restaurants with menus exist)

#### Story \#6: View a Restaurant Menu (3 points)

**As** a customer

**I want** to open a restaurant and see its menu items with description and price

**So that** I know what is available before I order

**Priority:** Must-Have · **Estimated Points:** 3 · **Sprint:** 2 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-2, frontend, backend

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

**Dependencies:** Story \#4; Story \#5

### Ordering

#### Story \#7: Cart (5 points)

**As** a customer

**I want** to add items to a cart and change their quantities

**So that** I can build my order before I place it

**Priority:** Must-Have · **Estimated Points:** 5 · **Sprint:** 3 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-3, frontend

**Acceptance Criteria:**

1.  **Given** I'm viewing a menu

> **When** I tap "أضف" on an item
>
> **Then** it is added to my cart with quantity 1
>
> **And** the cart count and total update

2.  **Given** my cart has items

> **When** I increase or decrease a quantity
>
> **Then** the item total and the cart total update immediately
>
> **And** an item whose quantity reaches 0 is removed

3.  **Given** my cart has items from one restaurant

> **When** I add an item from another restaurant
>
> **Then** I am asked whether to empty the cart and start a new order
>
> **And** if I cancel, my cart stays as it was

4.  **Given** my cart is empty

> **When** I open it
>
> **Then** I see "السلة فارغة" and cannot continue to checkout

5.  **Given** I added items

> **When** I close the browser and come back later on the same device
>
> **Then** my cart is still there

**Dependencies:** Story \#6

#### Story \#8: Checkout and Place Order (8 points)

**As** a customer

**I want** to enter my delivery address and phone number and place the order (cash on delivery)

**So that** the restaurant gets my complete order and I pay when it arrives

**Priority:** Must-Have · **Estimated Points:** 8 · **Sprint:** 3 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-3, frontend, backend, database

**Acceptance Criteria:**

1.  **Given** my cart has items

> **When** I open the cart
>
> **Then** I see the order summary with the total and fields for address, phone and optional notes

2.  **Given** I'm not logged in

> **When** I try to place the order
>
> **Then** I am taken to the login page and back to my cart afterwards

3.  **Given** I entered an address and a valid phone number

> **When** I click "تأكيد الطلب"
>
> **Then** the order is created with status Pending
>
> **And** I am taken to the order page with "تم إرسال طلبك بنجاح!" and my cart is emptied

4.  **Given** the address is too short or the phone number is invalid

> **When** I try to place the order
>
> **Then** I see "العنوان قصير جداً" or "رقم الهاتف غير صحيح"
>
> **And** no order is created

5.  **Given** an item in my cart became unavailable

> **When** I try to place the order
>
> **Then** I see "بعض الأصناف غير متوفرة حالياً"
>
> **And** no order is created

6.  **Given** I placed an order

> **When** the total is calculated
>
> **Then** prices come from the current menu, not from my browser

**Dependencies:** Story \#1 (verified customer); Story \#7

### Restaurant Orders and Tracking

#### Story \#9: View, Accept or Reject Orders (5 points)

**As** a restaurant owner

**I want** to see new orders and accept or reject them

**So that** no order is missed or forgotten

**Priority:** Must-Have · **Estimated Points:** 5 · **Sprint:** 4 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-4, frontend, backend

**Acceptance Criteria:**

1.  **Given** customers placed orders

> **When** I open my orders dashboard
>
> **Then** I see new orders (tab "جديدة") with items, quantities, total, address, phone and notes, newest first

2.  **Given** a new order

> **When** I click "قبول الطلب"
>
> **Then** its status becomes Accepted and the customer sees it

3.  **Given** a new order

> **When** I click "رفض" and confirm
>
> **Then** its status becomes Rejected and the customer sees it

4.  **Given** I'm a restaurant owner

> **When** I open the dashboard
>
> **Then** I see only the orders of my own restaurant

5.  **Given** my dashboard is open

> **When** a customer places a new order
>
> **Then** it appears within 10 seconds without reloading

**Dependencies:** Story \#8

#### Story \#10: Prepare an Order and Hand It to a Driver (3 points)

**As** a restaurant owner

**I want** to mark an accepted order as being prepared and see which driver picks it up

**So that** the customer knows the order is in progress and I know who collects it

**Priority:** Must-Have · **Estimated Points:** 3 · **Sprint:** 4 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-4, frontend, backend

**Acceptance Criteria:**

1.  **Given** an accepted order

> **When** I click "بدء التحضير"
>
> **Then** its status becomes Preparing and the customer sees it

2.  **Given** no driver has taken the order yet

> **When** I look at it
>
> **Then** I see "بانتظار سائق يستلم الطلب"

3.  **Given** a driver took the order

> **When** I look at it
>
> **Then** I see the driver's name and phone number

4.  **Given** an order is being prepared

> **When** I look for a way to mark it On the way or Delivered
>
> **Then** there is none: picking up and delivering are the driver's steps, and no step can be skipped

**Dependencies:** Story \#9; Story \#13 (for the driver details)

#### Story \#11: Track the Current Order (5 points)

**As** a customer

**I want** to see the current status of my order

**So that** I do not need to call the restaurant to ask about it

**Priority:** Must-Have · **Estimated Points:** 5 · **Sprint:** 4 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-4, frontend, backend

**Acceptance Criteria:**

1.  **Given** I placed an order

> **When** I open it
>
> **Then** I see its items, total, address and a tracker: Pending → Accepted → Preparing → On the way → Delivered

2.  **Given** the restaurant or the driver changes the status

> **When** my order page is open
>
> **Then** the new status shows within 10 seconds without reloading

3.  **Given** the restaurant rejected my order

> **When** I view it
>
> **Then** I see "نعتذر، المطعم رفض هذا الطلب."

4.  **Given** a driver took my order

> **When** I view it
>
> **Then** I see the driver's name and a button to call them

5.  **Given** I'm a customer

> **When** I open an order that belongs to another customer
>
> **Then** I see "الطلب غير موجود"

**Dependencies:** Story \#8

#### Story \#12: Order History (3 points)

**As** a customer

**I want** to see a list of my previous orders

**So that** I can check what I ordered and when

**Priority:** Must-Have · **Estimated Points:** 3 · **Sprint:** 4 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-4, frontend, backend

**Acceptance Criteria:**

1.  **Given** I have orders

> **When** I open "طلباتي"
>
> **Then** I see current orders and previous orders, newest first, with restaurant, date, total and status

2.  **Given** I'm viewing the list

> **When** I click an order
>
> **Then** I see its items and delivery details

3.  **Given** I have no orders

> **When** I open "طلباتي"
>
> **Then** I see "ما عندك طلبات لسا"

**Dependencies:** Story \#8

### Delivery

#### Story \#13: Deliver Orders as a Driver (8 points)

**As** a delivery driver

**I want** to take orders that are waiting for a driver, pick them up and deliver them

**So that** customers get their food and I choose the deliveries that suit me

**Priority:** Must-Have · **Estimated Points:** 8 · **Sprint:** 5 · **Status:** Done

**GitHub Issue labels:** enhancement, must-have, sprint-5, frontend, backend, database

**Acceptance Criteria:**

1.  **Given** my driver account is not approved yet

> **When** I open my page
>
> **Then** I see "حسابك قيد المراجعة من الإدارة" and no orders

2.  **Given** I'm an approved driver

> **When** I open "طلبات متاحة"
>
> **Then** I see accepted orders that have no driver, with the restaurant address, the customer address and the amount to collect

3.  **Given** an available order

> **When** I click "أنا بوصّله"
>
> **Then** it moves to "توصيلاتي" and disappears for other drivers
>
> **And** if another driver took it a moment before, I see "الطلب مش متاح، يمكن أخذه سائق ثاني"

4.  **Given** I took an order but have not picked it up

> **When** I click "ترك الطلب"
>
> **Then** it goes back to the available orders

5.  **Given** I took an order

> **When** I click "استلمت الطلب من المطعم"
>
> **Then** its status becomes On the way for the customer and the restaurant
>
> **And** I can no longer give it back

6.  **Given** an order is on the way

> **When** I click "تم التوصيل" and confirm the amount collected
>
> **Then** its status becomes Delivered and it moves to my latest deliveries

**Dependencies:** Story \#9; Story \#16 (admin approves drivers)

## Should-Have Stories (Priority 2)

These 4 stories (18 points) improve the MVP and were built after the Must-Have stories worked.

#### Story \#14: Responsive Layout (5 points)

**As** a customer using my phone

**I want** pages that fit my screen

**So that** I can order from anywhere without a computer

**Priority:** Should-Have · **Estimated Points:** 5 · **Sprint:** 6 · **Status:** Done

**GitHub Issue labels:** enhancement, should-have, sprint-6, frontend

**Acceptance Criteria:**

1.  **Given** I open Tawseel on a phone

> **When** any page loads
>
> **Then** all content fits the screen without sideways scrolling

2.  **Given** I'm on a phone

> **When** I use the menu, cart and checkout
>
> **Then** buttons and fields are easy to tap and I can place an order

3.  **Given** I'm on a phone

> **When** I open the menu button in the top bar
>
> **Then** I see the pages of my account in a full-screen menu

**Dependencies:** Stories \#5 to \#8

#### Story \#15: Search and Filter Restaurants (3 points)

**As** a customer

**I want** to search restaurants by name and filter them by food category

**So that** I quickly find a place I know or the kind of food I want

**Priority:** Should-Have · **Estimated Points:** 3 · **Sprint:** 5 · **Status:** Done

**GitHub Issue labels:** enhancement, should-have, sprint-5, frontend, backend

**Acceptance Criteria:**

1.  **Given** I'm on the home page

> **When** I type part of a restaurant name
>
> **Then** only the matching restaurants are shown

2.  **Given** I'm on the home page

> **When** I choose a category (for example "برجر")
>
> **Then** only restaurants in that category are shown

3.  **Given** a category is selected

> **When** I choose "الكل"
>
> **Then** all restaurants are shown again

4.  **Given** nothing matches

> **When** the search runs
>
> **Then** I see "ما في مطاعم مطابقة"

**Dependencies:** Story \#5

#### Story \#16: Admin: Manage Users and Approve Drivers (5 points)

**As** an admin

**I want** to see all users, suspend or reactivate accounts and approve drivers

**So that** only trusted people use Tawseel and deliver orders

**Priority:** Should-Have · **Estimated Points:** 5 · **Sprint:** 5 · **Status:** Done

**GitHub Issue labels:** enhancement, should-have, sprint-5, frontend, backend

**Acceptance Criteria:**

1.  **Given** I'm logged in as an admin

> **When** I open "المستخدمين"
>
> **Then** I see all users with their role and status, and I can search and filter by role

2.  **Given** a driver is waiting for approval

> **When** I click to approve them
>
> **Then** the driver can see and take orders

3.  **Given** a user breaks the rules

> **When** I suspend their account
>
> **Then** they cannot log in and see that the account was suspended
>
> **And** I can reactivate it later

4.  **Given** another account is an admin

> **When** I try to change it
>
> **Then** I see "لا يمكن تعديل حساب أدمن"

**Dependencies:** Story \#1; Story \#2

#### Story \#17: Admin: Overview, Restaurants and Orders (5 points)

**As** an admin

**I want** to see the main numbers of the site, hide restaurants and see all orders

**So that** I can follow how Tawseel is doing and step in when something is wrong

**Priority:** Should-Have · **Estimated Points:** 5 · **Sprint:** 6 · **Status:** Done

**GitHub Issue labels:** enhancement, should-have, sprint-6, frontend, backend

**Acceptance Criteria:**

1.  **Given** I'm logged in as an admin

> **When** I open the overview
>
> **Then** I see the number of users, restaurants, orders (today and in total) and delivered sales, the orders by status, the latest orders and how many people are online now

2.  **Given** a restaurant must be taken down

> **When** I hide it
>
> **Then** customers no longer see it and cannot order from it

3.  **Given** I open "الطلبات"

> **When** I filter by status or restaurant
>
> **Then** I see only the matching orders and can open any of them

**Dependencies:** Stories \#8 and \#9 (orders exist)

## Nice-to-Have Stories (Priority 3)

These 3 stories (11 points) start only after the MVP works and only if time permits, in Sprint 6.

#### Story \#18: Cancel a Pending Order (3 points)

**As** a customer

**I want** to cancel my order while it is still Pending

**So that** I can fix a mistake without calling the restaurant

**Priority:** Nice-to-Have · **Estimated Points:** 3 · **Sprint:** 6 · **Status:** Not started

**GitHub Issue labels:** enhancement, nice-to-have, sprint-6, frontend, backend

**Acceptance Criteria:**

1.  **Given** my order is Pending

> **When** I click "إلغاء الطلب" and confirm
>
> **Then** its status becomes Cancelled and the restaurant sees it as cancelled

2.  **Given** the restaurant already accepted my order

> **When** I view it
>
> **Then** there is no cancel button

3.  **Given** the restaurant accepts at the same moment I cancel

> **When** both actions arrive
>
> **Then** only one of them succeeds and the other person sees why

**Dependencies:** Stories \#8 and \#9

#### Story \#19: Restaurant Open or Closed (3 points)

**As** a restaurant owner

**I want** to mark my restaurant Open or Closed

**So that** customers do not order when I am closed

**Priority:** Nice-to-Have · **Estimated Points:** 3 · **Sprint:** 6 · **Status:** Not started

**GitHub Issue labels:** enhancement, nice-to-have, sprint-6, frontend, backend, database

**Acceptance Criteria:**

1.  **Given** I mark my restaurant Closed

> **When** a customer views the restaurant list
>
> **Then** it is shown as closed

2.  **Given** my restaurant is Closed

> **When** a customer tries to order from it
>
> **Then** they see that the restaurant is closed and no order is created

3.  **Given** I mark it Open again

> **When** a customer views it
>
> **Then** they can order as usual

**Dependencies:** Story \#4 (restaurant settings)

#### Story \#20: Ratings and Reviews (5 points)

**As** a customer

**I want** to give a star rating and a short comment after my order is delivered

**So that** other customers can choose better restaurants

**Priority:** Nice-to-Have · **Estimated Points:** 5 · **Sprint:** 6 · **Status:** Not started

**GitHub Issue labels:** enhancement, nice-to-have, sprint-6, frontend, backend, database

**Acceptance Criteria:**

1.  **Given** my order was delivered

> **When** I choose 1 to 5 stars and write a comment
>
> **Then** my review appears on the restaurant page

2.  **Given** my order is not delivered yet

> **When** I view it
>
> **Then** I cannot leave a review

3.  **Given** I already reviewed an order

> **When** I try to review it again
>
> **Then** I see that I already rated it

**Dependencies:** Story \#13 (orders reach Delivered)

## Icebox (Future Ideas)

These ideas are outside the scope of this semester and are not planned:

- Online card payment

- Live map tracking of the driver

- SMS or push notifications for every status change

- Promo codes and loyalty points

## Definition of Done and Sprint Plan

A story is done only when every item below is checked. Each story is tracked as one GitHub Issue on the project board, with priority, sprint and area labels and its sprint milestone.

- [ ] All acceptance criteria are verified

- [ ] Unit tests are written and passing (CI is green)

- [ ] Code is reviewed by another team member and merged to main through a pull request

- [ ] The Product Owner accepts the story

The plan follows the sprint dates of the project proposal. Sprint 6 also holds final testing and the presentation, so Nice-to-Have stories start only if the team is ahead.

| **Sprint** | **Weeks** | **Stories**                                                                                | **Points** |
|------------|-----------|--------------------------------------------------------------------------------------------|------------|
| Sprint 1   | 3–4       | \#1, \#2, \#3                                                                              | 16         |
| Sprint 2   | 5–6       | \#4, \#5, \#6                                                                              | 11         |
| Sprint 3   | 7–8       | \#7, \#8                                                                                   | 13         |
| Sprint 4   | 9–10      | \#9, \#10, \#11, \#12                                                                      | 16         |
| Sprint 5   | 11–12     | \#13, \#15, \#16                                                                           | 16         |
| Sprint 6   | 13–14     | \#14, \#17 (Nice-to-Have \#18, \#19, \#20 if time permits), final testing and presentation | 10 (+11)   |
