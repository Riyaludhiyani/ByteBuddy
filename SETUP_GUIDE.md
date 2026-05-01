# ByteBuddy - Project Structure & Setup Guide

## 📁 Project Overview

ByteBuddy is an AI-powered chatbot application with user authentication, built with React (frontend) and Node.js/Express (backend).

## 🏗️ Backend Folder Structure

```
backend/
├── models/
│   ├── User.js              # User data model (MongoDB example)
│   └── Token.js             # JWT token utilities
├── controllers/
│   └── authController.js    # Authentication logic (signup, login, logout)
├── routers/
│   ├── authRoutes.js        # Authentication endpoints
│   └── chatRoutes.js        # Chat endpoints (protected)
├── middlewares/
│   └── auth.js              # JWT authentication middleware
├── server.js                # Main server file
├── .env                     # Environment variables
└── package.json             # Dependencies
```

## 🎨 Frontend Folder Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── ChatContainer/   # Main chat component
│   │   ├── ChatHeader/      # Header component
│   │   ├── MessageList/     # Message list component
│   │   ├── MessageItem/     # Individual message component
│   │   └── InputBox/        # Input field component
│   ├── pages/
│   │   ├── Landing/         # Landing page with navbar & features
│   │   ├── Login/           # Login page
│   │   ├── Signup/          # Signup page
│   │   └── Chat/            # Protected chat page
│   ├── App.js               # React Router setup
│   └── App.css              # Global styles
└── package.json
```

## 🔐 Authentication Flow

### Signup/Login Process:
1. User submits email and password on signup/login page
2. Backend validates input and creates/authenticates user
3. Backend generates JWT token
4. Token stored in localStorage (frontend)
5. Token sent with every request to protected routes

### Protected Routes:
- `/chat` - Requires valid JWT token
- Backend verifies token using authMiddleware
- Unauthorized requests return 401 status

## 🚀 API Endpoints

### Authentication Endpoints

#### POST `/api/auth/signup`
**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Signup successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123456",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### POST `/api/auth/login`
**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123456",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Chat Endpoints

#### POST `/chat`
**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "message": "Hello, how are you?"
}
```

**Response:**
```json
{
  "reply": "I'm doing great! How can I help you today?"
}
```

## 🛠️ Setup Instructions

### Backend Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Create `.env` file:**
   ```
   GROQ_API_KEY=your_groq_api_key_here
   JWT_SECRET=your_jwt_secret_key
   ```

3. **Start server:**
   ```bash
   npm start
   ```

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

## 📦 Required Packages

### Backend
- `express` - Web framework
- `cors` - Cross-origin support
- `dotenv` - Environment variables
- `groq-sdk` - Groq AI API
- `jsonwebtoken` - JWT authentication

### Frontend
- `react` - UI library
- `react-router-dom` - Client-side routing
- `axios` - HTTP client

## 🎯 Pages Overview

### Landing Page (`/`)
- Beautiful marketing page
- Features showcase
- Pricing plans
- Navigation to login/signup

### Login Page (`/login`)
- Email and password input
- Authentication form
- Link to signup

### Signup Page (`/signup`)
- Name, email, password inputs
- Account creation form
- Link to login

### Chat Page (`/chat`)
- Protected route (requires token)
- Message display
- AI response interface
- Logout button

## 🔒 Security Features

- **JWT Token Authentication** - Secure user sessions
- **Protected Routes** - Only authenticated users can access chat
- **Middleware Protection** - authMiddleware verifies tokens
- **Password Hashing** - (Ready for bcrypt integration)
- **CORS** - Configured for cross-origin requests

## 📝 Next Steps

1. **Integrate MongoDB** - Replace in-memory user storage with MongoDB
2. **Add Password Hashing** - Use bcrypt for secure password storage
3. **Add Email Verification** - Verify user emails on signup
4. **Add Chat History** - Store and retrieve chat messages
5. **Add User Profiles** - User preferences and settings
6. **Deploy** - Deploy backend and frontend to production

## 🐛 Troubleshooting

### "Cannot find module" error
- Run `npm install` to ensure all dependencies are installed

### 401 Unauthorized error
- Check if token is stored in localStorage
- Token might be expired (regenerate by logging in again)
- Verify Authorization header format: `Bearer <token>`

### CORS errors
- Make sure CORS is enabled in backend
- Check that frontend URL is allowed in CORS config

## 📚 Resources

- [React Router Documentation](https://reactrouter.com/)
- [JWT Guide](https://jwt.io/introduction)
- [Express.js Guide](https://expressjs.com/)
- [Groq API Documentation](https://console.groq.com/docs)
