require('dotenv').config();
const express = require('express');
const cors = require("cors");
const Task = require("./models/Task");

const mongoose = require("mongoose");
const connectDB = require("./config/db");
// Connect DB
connectDB();

const app = express();

app.use(cors()); // allow all origins
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Dummy tasks data
const tasks = [
  { id: 1, title: "Task 1", description: "Desc 1" },
  { id: 2, title: "Task 2", description: "Desc 2" },
  { id: 3, title: "Task 3", description: "Desc 3" },
  { id: 4, title: "Task 4", description: "Desc 4" },
  { id: 5, title: "Task 5", description: "Desc 5" },
  { id: 6, title: "Task 6", description: "Desc 6" },
  { id: 7, title: "Task 7", description: "Desc 7" },
];


// Routes
app.get('/', (req, res) => {
  res.send('Express server is running');
});

// app.post('/login', (req, res) => {
//   res.send('Express server is running');
// });

app.get("/tasks", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const username = req.query.username;

  const filter = username ? { username } : {};

  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json({
    tasks,
    totalPages: Math.ceil(total / limit),
  });
});

app.post("/addtasks", async (req, res) => {
  try {
    const { title, description, username } = req.body;

    const task = await Task.create({
      title,
      description,
      username
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});