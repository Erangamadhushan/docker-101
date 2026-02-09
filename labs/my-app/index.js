import express from "express";
import connectDB from "./db.js";

const app = express();
const PORT = 3000;

// Connect database
connectDB();

app.get("/", (req, res) => {
  res.send("Docker 101 - My App");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
