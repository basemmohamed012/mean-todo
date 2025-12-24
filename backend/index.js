const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const todos = [
  { id: 1, title: "Learn MEAN Stack" },
  { id: 2, title: "Build To-Do App" },
  { id: 3, title: "Submit Project" }
];

app.get("/api/todos", (req, res) => {
  res.json(todos);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
