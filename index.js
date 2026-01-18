const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Express server is running");
});

const dataPath = path.join(process.cwd(), "data.json");

app.get("/items", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  res.json(data);
});

app.get("/items/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  const item = data.find((i) => i.id == req.params.id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

module.exports = app;
