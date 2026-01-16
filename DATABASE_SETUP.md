# To-Do App with MySQL Database Setup Guide

## Prerequisites
- Node.js (v16+)
- MySQL Server installed and running
- npm package manager

## Database Setup

### 1. Create the Database
Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE `to-do` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Verify Connection
Make sure MySQL is running on:
- **Host**: localhost
- **Port**: 3306
- **User**: root (default)
- **Password**: (leave empty or update in .env)

## Backend Setup

### 1. Install Backend Dependencies
```bash
cd "c:\Users\cw\Desktop\to do\server"
npm install
```

### 2. Configure Environment Variables
Edit `server\.env` file:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=to-do
DB_PORT=3306
SERVER_PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this
```

**If you have a MySQL password**, update the `DB_PASSWORD` field.

### 3. Start Backend Server
```bash
npm run dev
```

You should see:
```
✓ Database tables initialized
✓ Server running on http://localhost:5000
```

## Frontend Setup

### 1. Install Frontend Dependencies
```bash
cd "c:\Users\cw\Desktop\to do"
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Database Tables Created Automatically

The server automatically creates two tables on first run:

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### Todos Table
```sql
CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  text VARCHAR(500) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
)
```

## Testing the App

1. **Sign Up**: Create a new account with email and password
2. **Sign In**: Log in with your credentials
3. **Add Todos**: Add, complete, and delete tasks
4. **View Data**: Check MySQL to see your data:
   ```sql
   SELECT * FROM `to-do`.users;
   SELECT * FROM `to-do`.todos;
   ```
5. **Sign Out**: Logout and sign back in - your data persists!

## Troubleshooting

### "Connection refused" error
- Make sure MySQL is running
- Check DB_HOST and DB_PORT in .env
- Verify MySQL credentials

### "Cannot find module" error
```bash
# In both frontend and server directories
npm install
```

### Port 5000 already in use
Change `SERVER_PORT` in `server\.env` to another port and update API_URL in components.

### Database not found
Manually create the database:
```sql
CREATE DATABASE `to-do`;
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/signin` - Login

### Todos (requires JWT token)
- `GET /api/todos` - Get all user's todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `DELETE /api/todos/completed/clear` - Clear completed todos

## Security Notes
- Passwords are hashed with bcryptjs
- JWT tokens expire after 7 days
- Change `JWT_SECRET` in production
- Use environment variables for sensitive data
