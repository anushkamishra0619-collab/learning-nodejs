import express from "express";
const app=express();
app.get("/",(req,resp)=>{
    resp.send("Home page");
})
app.get("/users",(req,resp)=>{
    resp.send("Users page");
})
app.get("/error",(req,resp)=>{
    const error=newerror("try new");
    error.status=404;
    next(error);
})
app.use((error,req,resp,next)=>{
    resp.status(error.status || 500).send("Try after some time");
})
app.listen(7000);

