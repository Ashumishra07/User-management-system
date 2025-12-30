# User Management System (Full Stack)

A secure, role-based User Management System built using **Node.js, Express, MongoDB, and React.js**.  
The system supports **authentication, authorization, user profile management, and admin user control**.

---

##  Features

###  Authentication
- User signup with email, password, and full name
- Email format validation
- Password strength validation
- JWT-based authentication
- Login & logout functionality
- Get current logged-in user (`/me`)

###  User Features
- View own profile
- Update full name and email
- Change password
- View last login time

###  Admin Features
- View all users with pagination
- Activate / deactivate user accounts
- Role-based access control (Admin/User)

###  Security
- Password hashing using bcrypt
- JWT authentication
- Protected routes
- Role-based authorization
- Input validation
- Environment variables for secrets
- Proper HTTP status codes
- Consistent error responses

---

##  Tech Stack

**Frontend**
- React.js
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT
- bcrypt

---

## Backend Folder Structure

backend/
│── src/
│ ├── controllers/
│ ├── services/
│ ├── routes/
│ ├── models/
│ ├── middlewares/
│ ├── utils/
│ ├── config/
│ └── server.js
│── .env
│── package.json


---

## Frontend Folder Structure
frontend/
│── src/
│ ├── pages/
│ ├── components/
│ ├── routes/
│ ├── api/
│ ├── index.css
│ └── App.js
│── package.json


---

##  How to Run Locally

### Backend
```bash
cd backend
npm install
npm run dev

### Frontend
cd frontend
npm install
npm start




---

## 🔑 Environment Variables

Create a `.env` file in backend:

PORT=5000
MONGO_URI=mongodb://localhost:27017/
JWT_SECRET=Ashutoshmishra@2004


###Api Documentation link
-postman collection link
https://ashutoshrmishra07-4966368.postman.co/workspace/Personal-Workspace~517382b4-5e50-44d5-ae2b-86bc872ea80d/collection/47289416-312e36cd-fd3d-4bb3-b871-96bc055ad21c?action=share&source=copy-link&creator=47289416
