
# Quiz App 🎯

A simple Quiz Application built using **Node.js**, **Express**, and **MongoDB Atlas**.  
Users can login, attempt a quiz, and save their score in the database.

---

## 🚀 Features
- User Login
- Quiz Page
- Score saved in MongoDB
- Prevents multiple attempts
- Deployed using Render

---

## 🛠️ Tech Stack
- Backend: Node.js, Express
- Database: MongoDB Atlas
- ODM: Mongoose
- Environment Variables: dotenv

---

## 📂 Project Structure
quiz-app/
│
├─ models/
│ └─ users.js
│
├─ public/
│ ├─ login.html
│ ├─ quiz.html
│
├─ app.js
├─ package.json
├─ .gitignore
└─ README.md


---

## ⚙️ Environment Variables
Create a `.env` file **(do not push to GitHub)**



PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/quizApp


---

## ▶️ Run Locally

```bash
npm install
node app.js


Open browser:

http://localhost:3000/login
