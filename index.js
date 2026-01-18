const express = require("express");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Express server is running");
});
const fs = require("fs");

app.get("/items", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data.json"));
  res.json(data);
});

app.get("/items/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data.json"));
  const item = data.find((i) => i.id == req.params.id);
  res.json(item);
});

// app.post("/items", (req, res) => {
//   const data = JSON.parse(fs.readFileSync("./data.json"));
//   const newItem = { id: Date.now(), ...req.body };
//   data.push(newItem);
//   fs.writeFileSync("./data.json", JSON.stringify(data, null, 2));
//   res.json(newItem);
// });

// start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
