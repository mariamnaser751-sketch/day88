// // /**
//  * Load users from JSON file
//  *
//  * @param {string} dbFile
//  *     This is the path to the json file
//  */
// function loadUsers(users, dbFile) {
// }

// /**
//  * Load tasks from JSON file
 
//  * @param {string} dbFile
//  *     This is the path to the json file
 
// function loadTasks(tasks, dbFile) {
// }

// /**
//  * Save tasks to JSON file
//  *
//  * @param {string} dbFile
//  *     This is the path to the json file
//  */
// function saveTasks(tasks, dbFile) {
// }

// /**
//  * Save users to JSON file
//  *
//  * @param {string} dbFile
//  *     This is the path to the json file
//  */
// function saveUsers(users, dbFile) {
// }

// module.exports = {
//     loadUsers,
//     loadTasks,
//     saveTasks,
//     saveUsers
// };


////////////////////////////////////////////////////////////
const express = require("express");
const app = express();
app.use(express.json());
const PORT = 3000; 

// تعريف users
let users = [];

// حاول تقرا users.json لو موجود
try {
  const data = fs.readFileSync("./users.json", "utf8");
  users = JSON.parse(data);
} catch (err) {
  console.error("⚠️ مفيش users.json أو الملف فاضي - جاري استخدام Array فاضي");
  users = [];
}


// تحميل المستخدمين
function loadUsers(dbFile) {
  if (fs.existsSync(dbFile)) {
    return JSON.parse(fs.readFileSync(dbFile));
  }
  return [];
}

// تحميل المهام
function loadTasks(dbFile) {
  if (fs.existsSync(dbFile)) {
    return JSON.parse(fs.readFileSync(dbFile));
  }
  return [];
}

// حفظ المستخدمين
function saveUsers(users, dbFile) {
  fs.writeFileSync(dbFile, JSON.stringify(users, null, 2));
}

// حفظ المهام
function saveTasks(tasks, dbFile) {
  fs.writeFileSync(dbFile, JSON.stringify(tasks, null, 2));
}

module.exports = {
  loadUsers,
  loadTasks,
  saveUsers,
  saveTasks,
};
app.post("/login", (req, res) => {
    const { username, email, password } = req.body;
    if ((!username && !email) || !password) {
        return res.status(400).json({ error: "username/email and password are required" });
    }
    const user = users.find(u =>
        (username && u.username === username) ||
        (email && u.email === email)
    );
    if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ message: "Login successful", user });
        });
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// GET all users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.send("Login successful");
  } else {
    res.status(401).send("Invalid credentials");
  }
});

// GET كل اليوزرز
app.get("/users", (req, res) => {
  res.json(users);
});

// POST login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.send("Login successful ✅");
  } else {
    res.status(401).send("Invalid credentials ❌");
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
