# 📝 Notes App (MERN)

A simple and secure **Notes Management Application** built with **MERN stack** (MongoDB, Express, React, Node.js).  
Users can **sign up, log in, create, edit, delete, and view notes**.  
Authentication is powered by **JWT** and passwords are securely hashed with **bcrypt**.

---

## 🚀 Features

- 🔐 **User Authentication** (Signup / Login / Logout)
- 🛡️ **Password Hashing** with bcrypt
- 📄 **CRUD Notes** (Create, Read, Update, Delete)
- 🎭 **Context API** for state management (Auth & Notes)
- 🌐 **RESTful APIs** (Express + MongoDB)
- 🍪 **JWT-based authentication**
- 🎉 **React-Toastify** notifications
- 📱 Responsive frontend (React + React Router)
- 📬 **Contact Form**: Users can send messages via a contact form
  - Messages are stored in MongoDB
  - Admin receives email notifications
  - Users receive confirmation emails

---

## 🛠️ Tech Stack

**Frontend:**

- React.js (Vite or CRA)
- React Router DOM
- React Toastify
- Context API

**Backend:**

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- nodemailer (with Gmail OAuth2)
- googleapis (OAuth2 for Gmail)

---

## 📂 Project Structure

```txt
/backend
 ├── models/
 │   └── User.js
 │   └── Messages.js
 ├── routes/
 │   └── userRouter.js
 │   └── notesRouter.js
 │   └── messageRouter.js
 ├── middlewares/
 │   └── fetchUser.js
 ├── controllers/
 |   └── messageController.js
 ├── services/
 |   └── mailService.js
 ├── db.js
 ├── index.js
 └── .env

/frontend
 ├── src/
 │   ├── components/
 │   ├── context/
 │   │   ├── auth/
 │   │   │   └── AuthState.jsx
 │   │   ├── notes/
 │   │   │   └── NoteState.jsx
 │   ├── App.jsx
 │   └── main.jsx
 |
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repo

```bash
git clone https://github.com/your-username/notes-app.git
cd notes-app
```

### 2️⃣ Backend Setup

Create a `.env` file in `/backend`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/notes
JWT_SECRET=yourSuperSecretKey
PORT=3000

GOOGLE_EMAIL_USER=your-email@gmail.com
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REFRESH_TOKEN=your-google-refresh-token
GOOGLE_REDIRECT_URI=your-google-redirect-url
CONTACT_RECEIVER=your-email@gmail.com
```

Start backend:

```bash
cd backend
npm install
nodemon index
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📌 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint            | Description                  |
| ------ | ------------------- | ---------------------------- |
| POST   | `/api/user/signup`  | Register new user            |
| POST   | `/api/user/login`   | Login existing user          |
| POST   | `/api/user/getuser` | Get user details (protected) |

### 📝 Notes Routes

| Method | Endpoint                    | Description        |
| ------ | --------------------------- | ------------------ |
| GET    | `/api/notes/getallnotes`    | Get all user notes |
| POST   | `/api/notes/createnote`     | Create a new note  |
| PUT    | `/api/notes/updatenote/:id` | Update a note      |
| DELETE | `/api/notes/deletenote/:id` | Delete a note      |

### 📝 Contact Routes

| Method | Endpoint       | Description            |
| ------ | -------------- | ---------------------- |
| POST   | `/api/message` | Send a contact message |

---

## 🛡️ Security

- Passwords are **hashed** before storing in DB
- **JWT** is used for authentication
- Protected routes require a valid `auth-token` in headers

---

## 📧 Contact Form (Email Setup)

This app uses Gmail with OAuth2.
To enable email notifications:

1. Create a project in Google Cloud Console
2. Enable Gmail API
3. Generate OAuth 2.0 credentials (Client ID, Secret, Refresh Token)
4. Add values to `.env` as shown above

Both admin and users will receive styled HTML emails when the form is submitted.
