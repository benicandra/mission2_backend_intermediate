import express from "express";
import { pool } from "./db.js";

const app = express();
const port = 3001;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Course Management API" });
});

app.get("/courses", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM courses ORDER BY created DESC"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/courses/:id", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM courses WHERE id = ?", [
    req.params.id,
  ]);
  res.json(rows[0]);
});

app.post("/courses", async (req, res) => {
  const { title, description } = req.body;
  const [result] = await pool.query(
    "INSERT INTO courses (title, description) VALUES (?, ?)",
    [title, description]
  );
  res.json({ id: result.insertId, title, description });
});

app.put("/courses/:id", async (req, res) => {
  const { title, description } = req.body;
  const id = req.params.id;
  await pool.query(
    "UPDATE courses SET title = ?, description = ? WHERE id = ?",
    [title, description, id]
  );
  res.json({ id, title, description });
});

app.delete("/courses/:id", async (req, res) => {
  const id = req.params.id;
  await pool.query("DELETE FROM courses WHERE id = ?", [id]);
  res.json({ message: "Course deleted successfully" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
