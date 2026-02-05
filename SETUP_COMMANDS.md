# Database Setup Commands

## Where to Run These Commands

**Location**: Project root directory  
**Path**: `d:\AWT_PROJECT\expense-managment-app`

You should see these files in the directory:
- ✅ `package.json`
- ✅ `prisma/schema.prisma`
- ✅ `.env` file

---

## Step-by-Step Commands

Run these commands **one by one** in your terminal (PowerShell/Command Prompt) from the project root:

### 1. Generate Prisma Client
```bash
npx prisma generate
```
**What it does**: Generates the Prisma Client based on your schema

### 2. Create Database Tables
```bash
npx prisma migrate dev --name init
```
**What it does**: Creates all tables in your MySQL database based on `prisma/schema.prisma`

### 3. (Optional) Seed Sample Data
```bash
npx prisma db seed
```
**What it does**: Adds initial data (admin user, categories, projects)

---

## Verify Tables Were Created

### Option 1: Using Prisma Studio (GUI)
```bash
npx prisma studio
```
Opens a web interface at `http://localhost:5555`

### Option 2: Using MySQL Command Line
```bash
mysql -u root -p
```
Then in MySQL:
```sql
USE expense_management;
SHOW TABLES;
```

You should see these tables:
- users
- peoples
- categories
- sub_categories
- projects
- expenses
- incomes
- _prisma_migrations

---

## Troubleshooting

**Error: "Can't reach database server"**
- Make sure MySQL is running
- Check your `.env` file has correct DATABASE_URL
- Verify database `expense_management` exists

**Error: "Unknown database 'expense_management'"**
- Create the database first: `mysql -u root -p -e "CREATE DATABASE expense_management;"`

**Error: "Environment variable not found: DATABASE_URL"**
- Make sure `.env` file exists in project root
- Check `.env` file has `DATABASE_URL="mysql://..."`
