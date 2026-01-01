# beyondlabs
📝 Task Management System

A full-stack Task Management System where users can log in, create tasks, view their tasks, and log out securely.
The project is built using React (CRA) for the frontend and Node.js + Express + MongoDB for the backend.

🚀 Features
✅ Frontend (React – CRA)

User Login system

Redirects to Tasks page after login

Create new tasks (Title & Description)

View tasks created by the logged-in user

Pagination for task listing

Logout button (top-right corner)

Uses Axios for API communication

Username stored in localStorage

✅ Backend (Node.js & Express)

REST APIs built using Express.js

MongoDB used as the database

APIs to:

Create tasks

Fetch tasks by username

User-specific task handling

Clean and scalable project structure

🛠 Tech Stack
Frontend

React (Create React App)

Axios

CSS

Backend

Node.js

Express.js

MongoDB

Mongoose

📁 Project Structure
task-management-system/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── config/
│   ├── index.js
│   └── package.json

▶️ How to Run the Project
🔹 Frontend Setup (React)
cd frontend
npm install
npm start


The frontend will run on:

http://localhost:3000

🔹 Backend Setup (Node + Express)
cd backend
npm install
node index.js


The backend server will start on:

http://localhost:4000


(or the port configured in index.js)