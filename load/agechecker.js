import express from "express";
const app=express();
function ageChecker(req,resp,next){
    if(!req.query.age || req.query.age<18){
        resp.send("Alert! you cannot access this page");
    }else{
        next();
    }

}
app.use(ageChecker)
app.get("/",(req,resp)=>{
    resp.send("<h1> Home Page</h1>");
})
app.get("/login",(req,resp)=>{
    resp.send("<h1> Login Page</h1>");
})
app.get("/admin",(req,resp)=>{
    resp.send("<h1> Admin Page</h1>");
});
app.listen(4000);
