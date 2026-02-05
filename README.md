<<<<<<< HEAD
# Expense Management System

A comprehensive Expense Management System built with Next.js (App Router), Prisma ORM, and MySQL. This system helps companies manage employee-related expenses and incomes digitally with role-based access control.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Target Users](#target-users)
- [Functional Requirements](#functional-requirements)
- [Non-Functional Requirements](#non-functional-requirements)
- [User Roles & Permissions](#user-roles--permissions)
- [Use Cases](#use-cases)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Features](#features)
- [Development Roadmap](#development-roadmap)

---

## 🎯 Project Overview

The Expense Management System is a web application designed to help organizations efficiently track, manage, and analyze employee expenses and incomes. The system provides a digital solution for expense management, replacing traditional paper-based processes with a modern, user-friendly interface.

### Key Capabilities

- **Expense Tracking**: Record and manage employee expenses with categorization
- **Income Management**: Track and monitor income sources
- **Role-Based Access**: Different permissions for Administrators and Normal Users
- **Reporting & Analytics**: Dashboard with summaries and statistics
- **Project Management**: Associate expenses and incomes with projects
- **Category Management**: Organize expenses using categories and subcategories

---

## 🔍 Problem Statement

Traditional expense management processes in organizations suffer from several challenges:

1. **Manual Processing**: Paper-based expense reports are time-consuming and error-prone
2. **Lack of Visibility**: Difficulty in tracking expenses in real-time
3. **Approval Bottlenecks**: Delayed approvals due to physical document handling
4. **Limited Reporting**: Difficulty in generating comprehensive expense reports and analytics
5. **Data Inconsistency**: Manual entry leads to data inconsistencies and errors
6. **No Centralized System**: Expenses scattered across different systems or physical files
7. **Audit Challenges**: Difficulty in maintaining proper audit trails

**Solution**: A digital Expense Management System that provides real-time tracking, automated workflows, role-based access control, and comprehensive reporting capabilities.

---

## 🎯 Project Objectives

### Primary Objectives

1. **Digital Transformation**: Convert manual expense management to a digital platform
2. **Efficiency**: Reduce time spent on expense processing and approval
3. **Accuracy**: Minimize errors through automated data validation and structured input
4. **Transparency**: Provide real-time visibility into expenses and incomes
5. **Scalability**: Support multiple users and growing expense volumes
6. **Security**: Implement secure authentication and role-based access control
7. **Analytics**: Enable data-driven decision making through reporting and analytics

### Secondary Objectives

- Improve user experience with an intuitive interface
- Support multi-project expense tracking
- Enable category-based expense organization
- Provide audit trails for compliance
- Support future enhancements (export, advanced analytics, etc.)

---

## 👥 Target Users

### 1. **Administrators**
- **Role**: System administrators and finance managers
- **Responsibilities**:
  - Manage all users in the system
  - View all expenses and incomes across the organization
  - Create and manage categories, subcategories, and projects
  - Access comprehensive reports and analytics
  - Monitor system usage and data integrity

### 2. **Normal Users (Employees)**
- **Role**: Regular employees who submit expenses
- **Responsibilities**:
  - Create and submit expense records
  - Record income entries (if applicable)
  - View their own expense and income history
  - Access personal dashboard with summaries
  - Edit and delete their own records

---

## ✅ Functional Requirements

### Authentication & Authorization

1. **User Authentication**
   - Login with email and password
   - Secure session management with JWT tokens
   - Logout functionality
   - Password hashing using bcrypt

2. **Role-Based Access Control**
   - Two roles: ADMIN and USER
   - Different permissions based on role
   - Protected routes based on authentication status

### Expense Management

1. **Create Expense**
   - Add new expense records
   - Associate with category and optional subcategory
   - Link to projects (optional)
   - Include amount, date, and description
   - Upload receipt (URL field for future implementation)

2. **View Expenses**
   - List all expenses (filtered by user role)
   - Pagination support
   - View expense details with relationships

3. **Update Expense**
   - Edit existing expense records
   - Users can only edit their own expenses
   - Admins can edit any expense

4. **Delete Expense**
   - Remove expense records
   - Users can only delete their own expenses
   - Admins can delete any expense

### Income Management

1. **Create Income**
   - Add new income records
   - Associate with projects (optional)
   - Include amount, date, and description

2. **View Incomes**
   - List all incomes (filtered by user role)
   - Pagination support
   - View income details

### Category Management

1. **View Categories**
   - Display all categories with subcategories
   - View category details

2. **Create Categories** (Admin only)
   - Add new categories
   - Add subcategories to categories

### Project Management

1. **View Projects**
   - Display all projects
   - View project details

2. **Create Projects** (Admin only)
   - Add new projects
   - Set project status, start date, end date

### Dashboard

1. **User Dashboard**
   - Total income and expense summaries
   - Monthly income and expense summaries
   - Net amount calculations
   - Recent activity overview

2. **Admin Dashboard**
   - All user summaries
   - Total users count
   - Organization-wide statistics
   - Monthly summaries

### User Management (Admin only)

1. **View Users**
   - List all registered users
   - View user details and roles

---

## ⚡ Non-Functional Requirements

### Performance

- Page load time: < 2 seconds
- API response time: < 500ms for standard queries
- Support for pagination to handle large datasets
- Efficient database queries using Prisma ORM

### Security

- Password hashing using bcrypt (salt rounds: 10)
- JWT-based authentication
- HTTP-only cookies for token storage
- Role-based access control (RBAC)
- Input validation and sanitization
- SQL injection protection via Prisma ORM

### Usability

- Intuitive and responsive user interface
- Mobile-friendly design (responsive layout)
- Clear error messages
- Loading states for async operations
- Consistent navigation and layout

### Reliability

- Error handling for all API endpoints
- Database transaction support
- Data validation before database operations
- Graceful error messages to users

### Scalability

- Modular code structure
- Efficient database schema with proper indexes
- Support for future feature additions
- Clean separation of concerns

### Maintainability

- Clean code with comments
- TypeScript for type safety
- Consistent code structure
- Reusable components
- Well-organized folder structure

---

## 🔐 User Roles & Permissions

### Administrator (ADMIN)

**Full Access:**
- ✅ View all expenses (all users)
- ✅ View all incomes (all users)
- ✅ Create/Edit/Delete any expense
- ✅ Create/Edit/Delete any income
- ✅ Create/Edit categories and subcategories
- ✅ Create/Edit projects
- ✅ View all users
- ✅ Access admin dashboard with all data
- ✅ Access reports (future)

**Restrictions:**
- ❌ Cannot delete system-critical data (if implemented)

### Normal User (USER)

**Own Data Access:**
- ✅ View own expenses
- ✅ View own incomes
- ✅ Create/Edit/Delete own expenses
- ✅ Create/Edit own incomes
- ✅ View categories and subcategories (read-only)
- ✅ View projects (read-only)
- ✅ Access personal dashboard

**Restrictions:**
- ❌ Cannot view other users' expenses/incomes
- ❌ Cannot create/edit categories or projects
- ❌ Cannot view user management
- ❌ Cannot access admin-only features

---

## 📊 Use Cases

### Use Case 1: Employee Submits Expense

**Actor**: Normal User (Employee)

**Description**: An employee creates a new expense record for a business trip.

**Preconditions**: User is logged in

**Flow**:
1. User navigates to Expenses page
2. Clicks "Add New Expense"
3. Fills in expense details (category, amount, date, description)
4. Optionally selects subcategory and project
5. Submits the form
6. System validates and saves the expense
7. User is redirected to expenses list

**Postconditions**: Expense is saved and visible in user's expense list

---

### Use Case 2: Admin Views All Expenses

**Actor**: Administrator

**Description**: An admin views all expenses across the organization.

**Preconditions**: Admin is logged in

**Flow**:
1. Admin navigates to Expenses page
2. System displays all expenses from all users
3. Admin can see user information for each expense
4. Admin can filter, sort, or search (if implemented)
5. Admin can edit or delete any expense

**Postconditions**: Admin has visibility into all organizational expenses

---

### Use Case 3: User Views Dashboard

**Actor**: Normal User

**Description**: A user views their personal dashboard with expense/income summaries.

**Preconditions**: User is logged in

**Flow**:
1. User navigates to Dashboard
2. System calculates user's total income and expenses
3. System calculates monthly summaries
4. System displays net amount (income - expenses)
5. User sees their financial overview

**Postconditions**: User has clear view of their financial summary

---

### Use Case 4: Admin Creates Category

**Actor**: Administrator

**Description**: An admin creates a new expense category.

**Preconditions**: Admin is logged in

**Flow**:
1. Admin navigates to Categories page
2. Admin creates new category (API endpoint)
3. System validates and saves category
4. Category is available for expense classification
5. Admin can add subcategories to the category

**Postconditions**: New category is available for expense classification

---

### Use Case 5: User Edits Expense

**Actor**: Normal User

**Description**: A user edits their own expense record.

**Preconditions**: User is logged in and has created an expense

**Flow**:
1. User navigates to Expenses page
2. User clicks "Edit" on an expense they created
3. User modifies expense details
4. User submits the form
5. System validates and updates the expense
6. Updated expense is displayed

**Postconditions**: Expense is updated with new information

---

## 🛠 Tech Stack

### Frontend

- **Framework**: Next.js 16.1.1 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Custom reusable components

### Backend

- **Runtime**: Node.js
- **Framework**: Next.js API Routes
- **ORM**: Prisma 7.2.0
- **Database**: MySQL

### Authentication

- **Password Hashing**: bcryptjs
- **Token Management**: jsonwebtoken
- **Session Storage**: HTTP-only cookies

### Development Tools

- **Package Manager**: npm
- **Type Checking**: TypeScript
- **Linting**: ESLint
- **Version Control**: Git

---

## 📁 Project Structure

```
expense-managment-app/
├── app/                          # Next.js App Router
│   ├── (dashboard)/              # Protected routes group
│   │   ├── dashboard/            # Dashboard page
│   │   ├── expenses/             # Expense pages
│   │   │   ├── new/              # Add expense page
│   │   │   └── [id]/edit/        # Edit expense page
│   │   ├── incomes/              # Income pages
│   │   │   └── new/              # Add income page
│   │   ├── categories/           # Categories page
│   │   ├── projects/             # Projects page
│   │   ├── reports/              # Reports page
│   │   ├── users/                # Users page (Admin only)
│   │   └── layout.tsx            # Dashboard layout
│   ├── api/                      # API Routes
│   │   ├── login/                # POST /api/login
│   │   ├── logout/               # POST /api/logout
│   │   ├── me/                   # GET /api/me
│   │   ├── expenses/             # Expenses CRUD
│   │   │   └── [id]/             # PUT, DELETE /api/expenses/[id]
│   │   ├── incomes/              # Incomes CRUD
│   │   ├── categories/           # Categories API
│   │   ├── subcategories/        # Subcategories API
│   │   ├── projects/             # Projects API
│   │   └── users/                # Users API (Admin)
│   ├── login/                    # Login page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page (redirects to login)
│   └── globals.css               # Global styles
├── components/                   # React Components
│   ├── ui/                       # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   └── Table.tsx
│   └── layout/                   # Layout components
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       └── DashboardLayout.tsx
├── lib/                          # Utility libraries
│   ├── prisma.ts                 # Prisma client singleton
│   └── auth.ts                   # Authentication utilities
├── types/                        # TypeScript types
│   └── index.ts                  # Type definitions
├── prisma/                       # Prisma configuration
│   └── schema.prisma             # Database schema
├── public/                       # Static assets
├── .env                          # Environment variables
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── next.config.ts                # Next.js config
└── README.md                     # This file
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MySQL database server running
- npm or yarn package manager

### Installation Steps

1. **Clone the repository** (or use the existing project)
   ```bash
   cd expense-managment-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="mysql://USERNAME:PASSWORD@HOST:PORT/DATABASE_NAME"
   JWT_SECRET="your-super-secret-jwt-key-change-in-production"
   ```

   Example:
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/expense_management"
   JWT_SECRET="my-secret-key-12345"
   ```

4. **Set up the database**
   
   ```bash
   # Generate Prisma Client
   npx prisma generate
   
   # Run database migrations
   npx prisma migrate dev --name init
   
   # (Optional) Seed initial data
   # See prisma/seed.ts for seed script
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open the application**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Creating Initial Admin User

After running migrations, you'll need to create an admin user. You can do this through a database script or directly in the database:

```sql
-- Hash a password first (use bcrypt)
-- Example: password "admin123" hashed with bcrypt

INSERT INTO users (email, password, role, name, createdAt, updatedAt)
VALUES ('admin@example.com', '$2a$10$hashed_password_here', 'ADMIN', 'Admin User', NOW(), NOW());
```

Or create a seed script (see `prisma/seed.ts` if available).

---

## 🗄 Database Schema

### Entity Relationship Diagram (Text Description)

```
┌─────────┐
│  User   │
│─────────│
│ id (PK) │
│ email   │───┐
│ password│   │
│ role    │   │
│ name    │   │
└─────────┘   │
              │
              │ 1:N
              │
┌─────────────▼──────┐      ┌──────────────┐
│     Expense        │      │    Income    │
│────────────────────│      │──────────────│
│ id (PK)            │      │ id (PK)      │
│ userId (FK)────────┼──────┼─userId (FK)  │
│ peopleId (FK)      │      │ peopleId(FK) │
│ categoryId (FK)────┼──┐   │ projectId(FK)│
│ subCategoryId (FK) │  │   │ amount       │
│ projectId (FK)     │  │   │ description  │
│ amount             │  │   │ incomeDate   │
│ description        │  │   └──────────────┘
│ expenseDate        │  │
│ receiptUrl         │  │
└────────────────────┘  │
                        │
                        │ N:1
                        │
              ┌─────────▼─────────┐
              │     Category      │
              │───────────────────│
              │ id (PK)           │
              │ name              │
              │ description       │
              └───────────────────┘
                        │
                        │ 1:N
                        │
              ┌─────────▼─────────┐
              │   SubCategory     │
              │───────────────────│
              │ id (PK)           │
              │ categoryId (FK)   │
              │ name              │
              │ description       │
              └───────────────────┘

┌─────────┐        ┌──────────┐
│ People  │        │ Project  │
│─────────│        │──────────│
│ id (PK) │        │ id (PK)  │
│ name    │        │ name     │
│ email   │        │ status   │
│ phone   │        │ startDate│
│ address │        │ endDate  │
└─────────┘        └──────────┘
     │                   │
     │ N:1               │ N:1
     │                   │
     └───────────┬───────┘
                 │
        ┌────────▼──────────┐
        │   Expense/Income  │
        └───────────────────┘
```

### Key Relationships

- **User → Expense**: One-to-Many (one user has many expenses)
- **User → Income**: One-to-Many (one user has many incomes)
- **Category → SubCategory**: One-to-Many (one category has many subcategories)
- **Category → Expense**: One-to-Many (one category has many expenses)
- **SubCategory → Expense**: One-to-Many (one subcategory has many expenses)
- **Project → Expense**: One-to-Many (one project has many expenses)
- **Project → Income**: One-to-Many (one project has many incomes)
- **People → Expense**: One-to-Many (optional)
- **People → Income**: One-to-Many (optional)

### Audit Fields

All tables include:
- `createdAt`: DateTime (auto-set on creation)
- `updatedAt`: DateTime (auto-updated on modification)

---

## 🔌 API Endpoints

### Authentication

- **POST** `/api/login` - User login
  - Request: `{ email: string, password: string }`
  - Response: `{ success: boolean, user: User }`
  - Sets HTTP-only cookie with JWT token

- **POST** `/api/logout` - User logout
  - Response: `{ success: boolean }`
  - Removes auth cookie

- **GET** `/api/me` - Get current user
  - Response: `{ user: User }`
  - Requires authentication

### Expenses

- **GET** `/api/expenses` - Get all expenses
  - Query params: `page`, `limit`
  - Response: `{ expenses: Expense[], pagination: {...} }`
  - Filtered by user role (admin sees all, user sees own)

- **POST** `/api/expenses` - Create expense
  - Request: `{ categoryId, subCategoryId?, projectId?, amount, description?, expenseDate, receiptUrl? }`
  - Response: `{ expense: Expense }`
  - Requires authentication

- **PUT** `/api/expenses/[id]` - Update expense
  - Request: `{ categoryId?, subCategoryId?, projectId?, amount?, description?, expenseDate?, receiptUrl? }`
  - Response: `{ expense: Expense }`
  - Users can only update their own expenses

- **DELETE** `/api/expenses/[id]` - Delete expense
  - Response: `{ success: boolean }`
  - Users can only delete their own expenses

### Incomes

- **GET** `/api/incomes` - Get all incomes
  - Query params: `page`, `limit`
  - Response: `{ incomes: Income[], pagination: {...} }`
  - Filtered by user role

- **POST** `/api/incomes` - Create income
  - Request: `{ projectId?, amount, description?, incomeDate }`
  - Response: `{ income: Income }`
  - Requires authentication

### Categories

- **GET** `/api/categories` - Get all categories with subcategories
  - Response: `{ categories: Category[] }`
  - Requires authentication

- **POST** `/api/categories` - Create category (Admin only)
  - Request: `{ name, description? }`
  - Response: `{ category: Category }`

### Subcategories

- **GET** `/api/subcategories` - Get all subcategories
  - Query params: `categoryId` (optional filter)
  - Response: `{ subCategories: SubCategory[] }`
  - Requires authentication

- **POST** `/api/subcategories` - Create subcategory (Admin only)
  - Request: `{ categoryId, name, description? }`
  - Response: `{ subCategory: SubCategory }`

### Projects

- **GET** `/api/projects` - Get all projects
  - Response: `{ projects: Project[] }`
  - Requires authentication

- **POST** `/api/projects` - Create project (Admin only)
  - Request: `{ name, description?, status?, startDate?, endDate? }`
  - Response: `{ project: Project }`

### Users

- **GET** `/api/users` - Get all users (Admin only)
  - Response: `{ users: User[] }`
  - Requires admin role

---

## ✨ Features

### Week 1: Project Initiation ✅
- ✅ Problem statement and objectives defined
- ✅ Requirements documentation
- ✅ Project structure established
- ✅ README documentation

### Week 2: Database & API Design ✅
- ✅ Prisma schema with all tables
- ✅ Database relationships configured
- ✅ API routes implemented
- ✅ Authentication system

### Week 3: UI/UX Design & Routing ✅
- ✅ App Router routing structure
- ✅ Layout components (Navbar, Sidebar)
- ✅ Responsive design
- ✅ Wireframes (logical layout)

### Week 4: Frontend Development (Phase 1) ✅
- ✅ Login page
- ✅ Dashboard with role-based widgets
- ✅ Expense listing page
- ✅ Add/Edit expense forms
- ✅ Income listing page
- ✅ Category and project pages
- ✅ Reusable UI components

### Future: Week 5+ (Planned)
- 📊 Advanced reports and charts
- 📥 Export functionality (CSV, PDF)
- 📈 Analytics and insights
- 🔍 Advanced filtering and search
- 📷 Receipt upload and management
- 🔔 Notifications
- 📱 Mobile app (future)

---

## 📝 Development Roadmap

### Completed (Weeks 1-4)

- [x] Week 1: Project setup and documentation
- [x] Week 2: Database schema and API routes
- [x] Week 3: UI/UX design and routing
- [x] Week 4: Frontend development (Phase 1)

### Upcoming (Weeks 5+)

- [ ] Week 5: Advanced Reports
  - Detailed expense/income reports
  - Charts and visualizations
  - Date range filtering
  - Category-wise summaries

- [ ] Week 6: Export Functionality
  - CSV export
  - PDF generation
  - Excel export

- [ ] Week 7: Advanced Features
  - Receipt image upload
  - Email notifications
  - Advanced search and filters
  - Bulk operations

- [ ] Week 8: Testing & Deployment
  - Unit tests
  - Integration tests
  - E2E tests
  - Deployment setup

---

## 🔧 Development Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start           # Start production server

# Database
npx prisma generate  # Generate Prisma Client
npx prisma migrate   # Run database migrations
npx prisma studio    # Open Prisma Studio (database GUI)

# Linting
npm run lint        # Run ESLint
```

---

## 📄 License

This project is created for academic and real-world learning purposes.

---

## 👨‍💻 Author

Expense Management System - Academic Project

---

## 🙏 Acknowledgments

- Next.js team for the excellent framework
- Prisma team for the powerful ORM
- Tailwind CSS for the utility-first CSS framework

---

**Last Updated**: Week 4 - Frontend Development Phase 1 Complete
=======
# AWT-Project
>>>>>>> 85a125edf8765a3bb697b527bfe3bee6d80bc752
