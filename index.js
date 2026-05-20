const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("HOME WORKING");
});

app.get("/test", (req, res) => {
  res.send("TEST WORKING");
});

app.get("/hello", (req, res) => {
  res.send("HELLO WORKING");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});