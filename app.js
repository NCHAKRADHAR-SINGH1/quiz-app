const express=require("express");
const mongoose=require("mongoose");
const path=require("path");
const app=express();
//middleware
app.use(express.json())
app.use(express.static("public"))
//mongodb connection
mongoose.connect("mongodb://127.0.0.1:27017/loginApp")
.then(()=>console.log("mongodb connected"))
.catch(err=> console.log(err))
//extracting the schema (strcuture/model) from the models folder
const User=require("./models/users")
//login page from the server
app.get("/login",(req,res)=>{
  res.sendFile(path.join(__dirname,"public","login.html"));
});
//adding the details to the server(using post)
app.post("/login",async (req,res)=>{
  const {username,password}=req.body;
  const userDetails= await User.findOne({username});
  if(userDetails){
    if(userDetails.password===password){
      return  res.send(`welcome back ${username}`);
    }else{
      return res.send('password inccorrect');
    }
  }
  const user=new User({
    username:username,
    password:password
  });
  await user.save();
  console.log('user saved');
  res.end(`welcome ${username},data used in DB`);
});
app.listen(9000,()=>{
  console.log("server running on port 6000");
});