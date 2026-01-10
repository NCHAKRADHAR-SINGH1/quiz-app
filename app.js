const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();

/* ---------- Middleware ---------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // 👈 VERY IMPORTANT
app.use(express.static("public"));

/* ---------- MongoDB Connection ---------- */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* ---------- Model ---------- */
const User = require("./models/users");

/* ---------- Routes ---------- */
app.get("/", (req,res)=>{
  res.redirect("/login");
});
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});
app.get("/quiz",(req,res)=>{
  res.sendFile(path.join(__dirname,"public","quiz.html"));
});

app.post("/saveScore", async (req, res) => {
  const { username, password ,score} = req.body;

  const userDetails = await User.findOne({ username });

  if (userDetails) {
    if (userDetails.password === password) {
      return res.json({success:false,message:" already attempted"});
    } else {
      return res.json({success:true});
    }
  }

  const user = new User({
    username,
    password,
    score
  });

  await user.save();
  res.send(`Welcome ${username}, data saved in DB`);
});

/* ---------- Server ---------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});



