import express from "express"
import userData from "./api.json" with {type:"json"}
const app=express();
app.get("/",(req,resp)=>{
    console.log(userData);
    resp.send(userData)
})
app.get("/user/:id",(req,resp)=>{
    const id=req.params.id;
    console.log(id);
    const filteredData=userData.filter((user)=>user.id==id);
    resp.send(filteredData);
  
})
app.listen(1200);