import express from "express"
const app=express()
app.set("view engine","ejs")
app.get("/",(req,resp)=>{
    resp.render("home",{name:"Anushka Mishra" , domain:"Web developer"})
})
app.listen(4000)