import express from "express";
const app=express();
app.get("/",(req,resp)=>{
    resp.send("<h1>Home Page</h1>");
})
app.get("/login",(err,resp)=>{
    resp.send(`<form action="/submit" method="POST">
        <input type="text" name="name" placeholder="Enter Username">
        <input type="text" name="email" placeholder="Enter email">
        <button>Submit</button>
        </form>`);
})
app.post("/submit",(req,resp)=>{
    resp.send("<h1>Data Submitted</h1>");
})
app.listen(3200)