const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const app = express();

/* ---------- Middleware ---------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

/* ---------- MongoDB Connection ---------- */
require("dotenv").config();
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* ---------- Model ---------- */
const User = require("./models/users");

/* ---------- Routes ---------- */
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const userDetails = await User.findOne({ username });

  if (userDetails) {
    if (userDetails.password === password) {
      return res.send(`Welcome back ${username}`);
    } else {
      return res.send("Password incorrect");
    }
  }

  const user = new User({
    username,
    password
  });

  await user.save();
  res.send(`Welcome ${username}, data saved in DB`);
});

/* ---------- Server ---------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});


