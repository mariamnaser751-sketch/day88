// // Express Server Entry Point
// const express = require('express');
// const { loadTasks, loadUsers, saveTasks } = require('./bouns');

// const app = express();
// const PORT = 6060;

// // // Local Database
// // const tasks = [];
// // const users = [];

// loadTasks(tasks, "data/tasks.json");
// loadUsers(users, "data/users.json");

// // Middleware
// app.use(express.json());

// // Routes
// app.get('/api/tasks', (req, res) => {
//     // should get all tasks from tasks array
// });

// app.get('/api/tasks/search', (req, res) => {
//     // query string should contain keyword and we should search in tasks array using this keyword
//     // If the keyword exists on title or description we should respond with this task
// });

// app.post('/api/tasks', (req, res) => {
//     // body should contain these info title, description, priority(high, low, medium)

//     // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
//     saveTasks(tasks, "data/tasks.json");
// });

// app.get("/profile", (req, res)  => {
//     // we get query string from req and search user in users array
// });

// app.post("/register", (req, res)  => {
//     // body should contain these info username, email, password

//     // KEEP THIS CODE AFTER ADDING USER TO USERS ARRAY
//     saveTasks(users, "data/users.json");
// });

// app.post("/login", (req, res)  => {
//     // body should contain these info username or email, password
// });

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });


////////////////////////////////////////////////////////////////////////////////////////////////



// const express = require('express');
// const { loadTasks, loadUsers, saveTasks } = require('./bouns');

// const app = express();
// const PORT = 6060;

// const tasks = [];
// const users = [];

// loadTasks(tasks, "data/tasks.json");
// loadUsers(users, "data/users.json");

// app.use(express.json());


// app.get('/api/tasks', (req, res) => {
//     res.json(tasks);
// });

// app.get('/api/tasks/search', (req, res) => {
//     const keyword = req.query.keyword?.toLowerCase();
//     if (!keyword) {
//         return res.status(400).json({ error: "Keyword is required" });
//     }

//     const results = tasks.filter(task =>
//         task.title.toLowerCase().includes(keyword) ||
//         task.description.toLowerCase().includes(keyword)
//     );

//     res.json(results);
// });

// app.post('/api/tasks', (req, res) => {
//     const { title, description, priority } = req.body;

//     if (!title || !description || !priority) {
//         return res.status(400).json({ error: "title, description, and priority are required" });
//     }

//     const newTask = {
//         id: tasks.length + 1,
//         title,
//         description,
//         priority
//     };

//     tasks.push(newTask);
//     saveTasks(tasks, "data/tasks.json");

//     res.status(201).json(newTask);
// });

// app.get("/profile", (req, res)  => {
//     const { username, email } = req.query;

//     if (!username && !email) {
//         return res.status(400).json({ error: "username or email is required" });
//     }

//     const user = users.find(u =>
//         (username && u.username === username) ||
//         (email && u.email === email)
//     );

//     if (!user) {
//         return res.status(404).json({ error: "User not found" });
//     }

//     res.json(user);
// });

// app.post("/register", (req, res)  => {
//     const { username, email, password } = req.body;

//     if (!username || !email || !password) {
//         return res.status(400).json({ error: "username, email, and password are required" });
//     }

//     const newUser = {
//         id: users.length + 1,
//         username,
//         email,
//         password
//     };

//     users.push(newUser);
//     saveTasks(users, "data/users.json"); 

//     res.status(201).json({ message: "User registered successfully", user: newUser });
// });

// app.post("/login", (req, res)  => {
//     const { username, email, password } = req.body;

//     if ((!username && !email) || !password) {
//         return res.status(400).json({ error: "username/email and password are required" });
//     }

//     const user = users.find(u =>
//         (username && u.username === username) ||
//         (email && u.email === email)
//     );

//     if (!user || user.password !== password) {
//         return res.status(401).json({ error: "Invalid credentials" });
//     }

//     res.json({ message: "Login successful", user });
// });


// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });


/////////////////////////////////////////////////////////////////////////////////

const express = require("express");
const bodyParser = require("body-parser");
const { loadUsers, loadTasks, saveUsers, saveTasks } = require("./bouns");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// مصفوفات
let users = loadUsers("./users.json");
let tasks = loadTasks("./tasks.json");

// ✅ GET جميع المستخدمين
app.get("/users", (req, res) => {
  res.json(users);
});

// ✅ POST إضافة مستخدم جديد
app.post("/users", (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  saveUsers(users, "./users.json");
  res.json({ message: "User added", user: newUser });
});

// ✅ GET جميع المهام
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ✅ POST إضافة مهمة جديدة
app.post("/tasks", (req, res) => {
  const newTask = req.body;
  tasks.push(newTask);
  saveTasks(tasks, "./tasks.json");
  res.json({ message: "Task added", task: newTask });
});

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
