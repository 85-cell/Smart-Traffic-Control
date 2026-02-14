# Smart City Login Backend

A Node.js/Express backend for user authentication with JWT tokens and password hashing.

## Setup Instructions

### 1. Install Node.js

Download and install from https://nodejs.org/ (LTS version recommended)

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The server will run on `http://localhost:3000`

## API Endpoints

### Register User

**POST** `/api/register`

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "user": { "email": "john@example.com", "fullName": "John Doe" }
}
```

### Login User

**POST** `/api/login`

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "email": "john@example.com", "fullName": "John Doe" }
}
```

### Get User Profile

**GET** `/api/profile`
**Headers:** `Authorization: Bearer <token>`

**Response:**

```json
{
  "success": true,
  "user": { "id": 1, "email": "john@example.com", "fullName": "John Doe" }
}
```

### Logout

**POST** `/api/logout`

## Demo Credentials

- **Email:** demo@example.com
- **Password:** demo123

## Frontend Integration

Include `auth.js` in your HTML files and use these functions:

```html
<script src="auth.js"></script>

<!-- Register -->
<button onclick="register()">Register</button>

<!-- Login -->
<button onclick="login()">Login</button>

<!-- Get Profile -->
<button onclick="getProfile()">Get Profile</button>

<!-- Logout -->
<button onclick="logout()">Logout</button>
```

## Security Notes

1. **Change the SECRET_KEY** in `server.js` before deploying to production
2. Use HTTPS in production
3. Implement rate limiting for login attempts
4. Add email verification for new registrations
5. Implement password reset functionality
6. Use a proper database (MongoDB, PostgreSQL) instead of JSON file

## File Structure

- `server.js` - Backend server code
- `package.json` - Node.js dependencies
- `users.json` - User database (JSON file)
- `auth.js` - Frontend authentication helper
- `.env` - Environment variables
