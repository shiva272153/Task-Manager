# 🚀 TaskFlow - Scalable REST API with Authentication & RBAC

A full-stack task management application featuring a **Node.js/Express REST API** with **JWT Authentication**, **Role-Based Access Control (RBAC)**, and a **React.js frontend**. Built with scalability and security best practices in mind.

## 📋 Features

### Backend (Primary Focus)
- ✅ **User Registration & Login** with bcrypt password hashing
- ✅ **JWT Authentication** with secure token handling
- ✅ **Role-Based Access Control** (User vs Admin)
- ✅ **CRUD APIs** for Task management
- ✅ **API Versioning** (`/api/v1/`)
- ✅ **Input Validation & Sanitization** (express-validator)
- ✅ **Swagger API Documentation** (auto-generated)
- ✅ **Rate Limiting** & Security headers (Helmet)
- ✅ **Pagination & Filtering**
- ✅ **Global Error Handling**

### Frontend (Supportive)
- ✅ **React.js SPA** built with Vite
- ✅ **Login & Registration** forms with validation
- ✅ **Protected Dashboard** (JWT required)
- ✅ **Full CRUD** task management with modals
- ✅ **Status & Priority** filtering
- ✅ **Success/Error** toast notifications
- ✅ **Responsive** dark-themed design

### Security & Scalability
- ✅ Secure JWT token handling
- ✅ Password hashing with bcrypt (12 salt rounds)
- ✅ Input sanitization & validation
- ✅ Rate limiting (100 requests/15 min)
- ✅ Helmet security headers
- ✅ CORS configuration
- ✅ Scalable modular project structure

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js, Express.js |
| Database | MongoDB (with Mongoose ODM) |
| Authentication | JWT, bcryptjs |
| Validation | express-validator |
| API Docs | Swagger (swagger-jsdoc + swagger-ui-express) |
| Security | Helmet, express-rate-limit, CORS |
| Frontend | React.js (Vite), React Router, Axios |
| UI | Custom CSS (Dark Theme) |

---

## 📂 Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/         # Database connection
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/      # Auth, RBAC, validation, error handler
│   │   ├── models/          # Mongoose schemas (User, Task)
│   │   ├── routes/v1/       # Versioned API routes
│   │   └── app.js           # Express app configuration
│   ├── server.js            # Entry point
│   ├── .env                 # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # Auth context (JWT state)
│   │   ├── services/       # Axios API service
│   │   └── App.jsx         # Root component with routing
│   └── package.json
├── SCALABILITY.md           # Scalability considerations
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18+)
- **npm** (v9+)
- No MongoDB installation needed (uses in-memory server for development)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd backend-assignment
```

### 2. Start the Backend
```bash
cd backend
npm install
npm run dev
```
The API will be available at `http://localhost:5000`  
Swagger Docs at `http://localhost:5000/api-docs`

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:5173`

---

## 📚 API Documentation

### Base URL: `http://localhost:5000/api/v1`

### Auth Endpoints
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/auth/register` | Public | Register new user |
| POST | `/auth/login` | Public | Login & get JWT |
| GET | `/auth/profile` | Authenticated | Get profile |
| GET | `/auth/users` | Admin only | Get all users |

### Task Endpoints
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/tasks` | Authenticated | Get tasks (filtered by role) |
| GET | `/tasks/:id` | Authenticated | Get single task |
| POST | `/tasks` | Authenticated | Create task |
| PUT | `/tasks/:id` | Owner/Admin | Update task |
| DELETE | `/tasks/:id` | Owner/Admin | Delete task |

### Response Format
```json
{
  "success": true,
  "message": "Description of result",
  "data": { ... }
}
```

### Interactive Docs
Visit `http://localhost:5000/api-docs` for full Swagger documentation.

---

## 🔐 Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/backend_assignment
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

> **Note:** If MongoDB is not installed locally, the app automatically uses an in-memory MongoDB server for development.

---

## 🗄️ Database Schema

### Users
| Field | Type | Description |
|-------|------|-------------|
| name | String | User's full name (2-50 chars) |
| email | String | Unique email address |
| password | String | Bcrypt hashed password |
| role | String | `user` or `admin` |
| createdAt | Date | Auto-generated timestamp |

### Tasks
| Field | Type | Description |
|-------|------|-------------|
| title | String | Task title (2-100 chars) |
| description | String | Optional description (max 500) |
| status | String | `pending`, `in-progress`, `completed` |
| priority | String | `low`, `medium`, `high` |
| assignedTo | ObjectId | Reference to User |
| createdAt | Date | Auto-generated timestamp |

---

## 👥 Author

Built as a Backend Developer Intern assignment submission.

---

## 📄 License

ISC
