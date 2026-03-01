const express = require("express");
const path = require("path");
const workingHours = require("./middleware/workingHours.js");

const app = express();
const PORT = 3000;

// Middleware for working hours
app.use(workingHours);

// Serve static CSS
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
