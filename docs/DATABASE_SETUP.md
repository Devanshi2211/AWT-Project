# MySQL Database Setup Guide

Complete guide for setting up MySQL database for Expense Management System.

---

## Prerequisites

1. **MySQL Server installed** on your system
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Or use XAMPP/WAMP which includes MySQL

2. **MySQL is running**
   - Check if MySQL service is running
   - Default port: `3306`

---

## Step-by-Step Setup

### Option 1: Using MySQL Command Line

#### Step 1: Connect to MySQL

Open your terminal/command prompt and connect to MySQL:

```bash
# On Windows (if MySQL is in PATH)
mysql -u root -p

# On Linux/Mac
mysql -u root -p
```

Enter your MySQL root password when prompted.

#### Step 2: Create the Database

Once connected to MySQL, run:

```sql
CREATE DATABASE expense_management;

-- Verify database was created
SHOW DATABASES;
```

You should see `expense_management` in the list.

#### Step 3: (Optional) Create a Dedicated User

For better security, create a dedicated database user:

```sql
-- Create user (replace 'password' with a strong password)
CREATE USER 'expense_user'@'localhost' IDENTIFIED BY 'your_secure_password';

-- Grant all privileges on the database
GRANT ALL PRIVILEGES ON expense_management.* TO 'expense_user'@'localhost';

-- Reload privileges
FLUSH PRIVILEGES;

-- Exit MySQL
EXIT;
```

---

### Option 2: Using MySQL Workbench (GUI)

1. **Open MySQL Workbench**
   - Connect to your MySQL server

2. **Create Database**
   - Click "Create a new schema" button (or right-click in Schemas panel)
   - Name: `expense_management`
   - Collation: `utf8mb4_unicode_ci` (or default)
   - Click "Apply"

3. **Create User (Optional)**
   - Go to "Server" → "Users and Privileges"
   - Click "Add Account"
   - Login Name: `expense_user`
   - Password: `your_secure_password`
   - Under "Administrative Roles": Grant "DB Admin"
   - Under "Schema Privileges": Add schema `expense_management`, grant all privileges
   - Click "Apply"

---

## Step 4: Update Environment Variables

Update your `.env` file in the project root with your MySQL connection:

### If using root user:
```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/expense_management"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
```

### If using dedicated user:
```env
DATABASE_URL="mysql://expense_user:YOUR_PASSWORD@localhost:3306/expense_management"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
```

**Examples:**

```env
# Example 1: Root user with password "mypassword"
DATABASE_URL="mysql://root:mypassword@localhost:3306/expense_management"

# Example 2: Root user with no password (not recommended)
DATABASE_URL="mysql://root@localhost:3306/expense_management"

# Example 3: Custom user
DATABASE_URL="mysql://expense_user:securepass123@localhost:3306/expense_management"

# Example 4: Remote MySQL server
DATABASE_URL="mysql://user:password@192.168.1.100:3306/expense_management"
```

**Important Notes:**
- Replace `YOUR_PASSWORD` with your actual MySQL password
- No spaces around `=` in `.env` file
- If password contains special characters, URL-encode them (e.g., `@` becomes `%40`)

---

## Step 5: Test Connection

Test if Prisma can connect to your database:

```bash
# This will test the connection and show your database schema
npx prisma db pull --print
```

Or simply run:

```bash
# Generate Prisma Client (this will also test connection)
npx prisma generate
```

If you see errors, check:
- MySQL is running
- Database name is correct
- Username/password are correct
- Database exists

---

## Step 6: Create Database Tables

Run Prisma migrations to create all tables:

```bash
npx prisma migrate dev --name init
```

This will:
1. Create all tables based on `prisma/schema.prisma`
2. Create a `_prisma_migrations` table to track migrations
3. Generate Prisma Client

**Expected Output:**
```
✔ Generated Prisma Client
✔ Applied migration `20240101000000_init` to database
```

---

## Step 7: (Optional) Seed Initial Data

To populate the database with initial data (admin user, categories, etc.):

```bash
npx prisma db seed
```

**Or manually run the seed script:**
```bash
npx tsx prisma/seed.ts
```

This creates:
- Admin user: `admin@example.com` / `admin123`
- Normal user: `user@example.com` / `user123`
- Sample categories and subcategories
- Sample project

---

## Step 8: Verify Tables Created

You can verify all tables were created:

### Using MySQL Command Line:
```bash
mysql -u root -p
USE expense_management;
SHOW TABLES;
```

You should see:
- `users`
- `peoples`
- `categories`
- `sub_categories`
- `projects`
- `expenses`
- `incomes`
- `_prisma_migrations`

### Using Prisma Studio (GUI):
```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555` where you can:
- View all tables
- Browse data
- Edit records manually

---

## Troubleshooting

### Issue: "Access denied for user"

**Solution:**
- Check username and password in `.env`
- Ensure user has privileges on the database
- Try using root user first: `mysql://root:PASSWORD@localhost:3306/expense_management`

### Issue: "Unknown database 'expense_management'"

**Solution:**
```sql
CREATE DATABASE expense_management;
```

### Issue: "Can't connect to MySQL server"

**Solutions:**
1. **Check MySQL is running:**
   ```bash
   # Windows (as Administrator)
   net start MySQL80
   
   # Linux/Mac
   sudo service mysql start
   # or
   sudo systemctl start mysql
   ```

2. **Check MySQL port:**
   - Default is `3306`
   - If different, update `.env`: `DATABASE_URL="mysql://user:pass@localhost:PORT/expense_management"`

3. **Check firewall settings**

### Issue: "SSL connection error"

**Solution:**
Add `?sslaccept=accept_invalid_certs` to DATABASE_URL:
```env
DATABASE_URL="mysql://root:password@localhost:3306/expense_management?sslaccept=accept_invalid_certs"
```

### Issue: Special characters in password

**Solution:**
URL-encode special characters in password:
- `@` → `%40`
- `#` → `%23`
- `$` → `%24`
- `%` → `%25`
- `&` → `%26`
- etc.

Example:
```env
# Password: "my@pass#123"
DATABASE_URL="mysql://root:my%40pass%23123@localhost:3306/expense_management"
```

---

## Quick Setup Script

For a quick setup, run these commands in order:

```bash
# 1. Create database (if not using GUI)
mysql -u root -p -e "CREATE DATABASE expense_management;"

# 2. Update .env file with your MySQL credentials
# Edit .env manually

# 3. Generate Prisma Client
npx prisma generate

# 4. Run migrations
npx prisma migrate dev --name init

# 5. Seed data (optional)
npx prisma db seed

# 6. Start the app
npm run dev
```

---

## Connection String Format

The DATABASE_URL format for MySQL:

```
mysql://USERNAME:PASSWORD@HOST:PORT/DATABASE_NAME?PARAMETERS
```

**Components:**
- `USERNAME`: MySQL username (e.g., `root`, `expense_user`)
- `PASSWORD`: MySQL password
- `HOST`: Server address (`localhost` for local)
- `PORT`: MySQL port (usually `3306`)
- `DATABASE_NAME`: Database name (`expense_management`)
- `PARAMETERS`: Optional query parameters

**Example:**
```
mysql://root:password123@localhost:3306/expense_management
```

---

## Next Steps

After database setup:
1. ✅ Database is ready
2. ✅ Tables are created
3. ✅ Run `npm run dev` to start the application
4. ✅ Open `http://localhost:3000` in your browser
5. ✅ Login with seeded credentials or create new users

---

## Useful MySQL Commands

```sql
-- Show all databases
SHOW DATABASES;

-- Use a database
USE expense_management;

-- Show all tables
SHOW TABLES;

-- Describe a table structure
DESCRIBE users;

-- Show table creation SQL
SHOW CREATE TABLE expenses;

-- Count records in a table
SELECT COUNT(*) FROM expenses;

-- View all users
SELECT id, email, role FROM users;

-- Delete all data from a table (careful!)
TRUNCATE TABLE expenses;

-- Drop database (careful - deletes everything!)
DROP DATABASE expense_management;
```

---

**Need help?** Check the main README.md or ensure your MySQL server is running and credentials are correct.
