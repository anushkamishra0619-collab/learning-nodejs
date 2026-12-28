import express from "express";
const app=express();
app.use(express.urlencoded({extended:false}))

app.get("/",(req,resp)=>{
    resp.send("Home Page");
})
app.get("/login",(req,resp)=>{
    resp.send(`<form action="/submit" method="POST">
        <input type="text" name="name" placeholder="Enter Username">
        <input type="text" name="email" placeholder="Enter email">
        <button>Submit</button>
        </form>
        `);
})
app.post("/submit",(req,resp)=>{
    console.log("user login details are",req.body);
    resp.send("submit page");
})
app.listen(5000);