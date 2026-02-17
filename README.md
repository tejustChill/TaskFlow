
# 🚀 TaskFlow

A full-stack Task Management application built with the MERN stack.

This project includes secure authentication using JWT, password hashing with bcrypt, and full CRUD functionality for managing tasks.

---

## 🔐 Features

### Authentication
- User Registration
- User Login
- JWT-based authentication
- Protected routes
- Logout functionality

### Dashboard
- Display logged-in user profile
- Create, Read, Update, Delete tasks
- Toggle task completion
- Search tasks
- Filter (All / Completed / Pending)
- Responsive UI using Bootstrap

---

## 🛡 Security Features

- Password hashing using bcrypt
- JWT authentication middleware
- Protected API routes
- Environment variables for secrets
- Structured error handling

---

## 🏗 Tech Stack

### Frontend
- React (Vite)
- Bootstrap
- Axios
- React Router
- Framer Motion
- Lucide Icons

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd mern-task-manager
````

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

---

### 3️⃣ Frontend Setup

Open new terminal:

```bash
cd frontend
npm install
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 🚀 Production Scaling Strategy

To scale this project for production:

* Deploy backend on AWS / Render
* Deploy frontend on Vercel / Netlify
* Use HTTPS and secure cookies
* Implement refresh tokens
* Add pagination and server-side filtering
* Add centralized logging
* Add rate limiting & security middleware (helmet)
* Dockerize application
* Add CI/CD pipeline

---

## 📦 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`
* GET `/api/auth/profile`

### Tasks

* GET `/api/tasks`
* POST `/api/tasks`
* PUT `/api/tasks/:id`
* DELETE `/api/tasks/:id`

---

## 👨‍💻 Author

Built as part of a full-stack assessment project.

```

---

# 🔒 STEP 3 — Add .gitignore Files

---

## ✅ Backend `.gitignore`

Inside `backend` create:

```

.gitignore

```

Paste:

```

node_modules
.env

```

---

## ✅ Frontend `.gitignore`

Inside `frontend` create:

```

.gitignore

```

Paste:

```

node_modules
dist

```

---

# 🔥 STEP 4 — Initialize Git

Open terminal:

```

cd C:\Users\tejun\mern-task-manager

```

Now run:

```

git init
git add .
git commit -m "Initial full-stack MERN task manager project"

```

---

# 🌍 STEP 5 — Create GitHub Repository

1. Go to 👉 https://github.com
2. Click ➕ (top right)
3. Click **New Repository**
4. Name:

```

mern-task-manager

```

5. DO NOT add README (we already have one)
6. Click **Create Repository**

---

# 🔗 STEP 6 — Connect Local to GitHub

GitHub will show commands.

Copy and run:

```

git remote add origin [https://github.com/YOUR_USERNAME/mern-task-manager.git](https://github.com/YOUR_USERNAME/mern-task-manager.git)
git branch -M main
git push -u origin main

