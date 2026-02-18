
# 🚀 TaskFlow

A full-stack Task Management application built using the MERN stack (MongoDB, Express, React, Node.js).

TaskFlow provides secure user authentication and a responsive dashboard where users can manage their tasks efficiently.

---

## 🔐 Features

### Authentication
- User Registration
- User Login
- JWT-based authentication
- Protected API routes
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

- Password hashing using **bcrypt**
- JWT authentication middleware
- Protected routes with token validation
- Environment variables for sensitive data
- Structured error handling

---

## 🏗 Tech Stack

### Frontend
- React (Vite)
- Bootstrap 5
- Axios
- React Router DOM
- Framer Motion
- Lucide Icons

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/tejustChill/TaskFlow.git
cd TaskFlow
````

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and add:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 📦 API Endpoints

### Authentication

* `POST /api/auth/register`
* `POST /api/auth/login`
* `GET /api/auth/profile`

### Tasks

* `GET /api/tasks`
* `POST /api/tasks`
* `PUT /api/tasks/:id`
* `DELETE /api/tasks/:id`

---

## 🚀 Production Scaling Strategy

If deployed to production, this application can be scaled by:

* Deploying backend on AWS / Render / Railway
* Deploying frontend on Vercel / Netlify
* Using HTTPS and secure cookies
* Implementing refresh tokens
* Adding pagination & server-side filtering
* Adding rate limiting and security middleware (Helmet)
* Using centralized logging (Winston / Sentry)
* Containerizing with Docker
* Setting up CI/CD pipeline (GitHub Actions)

---

## 👨‍💻 Author

Developed as part of a full-stack assessment project.

GitHub: https://github.com/tejustChill