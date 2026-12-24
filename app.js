const http=require("http");
const usersData=[
    {
        name:"Anushka",
        age:20,
        email:"anushkamishra0619@gmail.com",
    },
    {
        name:"Gargi",
        age:20,
        email:"gargiyadav711@gmail.com",
    },
    {
        name:"Priya",
        age:20,
        email:"priya234@gmail.com",
    },
    {
        name:"Tanishka",
        age:20,
        email:"tanishka123@gmail.com",
    },
    {
        name:"Anjali",
        age:20,
        email:"anjali67@gmail.com",
    },
    {
        name:"Anubha",
        age:20,
        email:"anubha4567@gmail.com",
    },
]
http.createServer((req,resp)=>{
    if(req.url=="/"){
        resp.setHeader("Content-Type","application/json");
        resp.write(JSON.stringify(usersData));
    }else if(req.url=="/login"){
        resp.write("Sign out page");

    }else{
        resp.write("otherpage");
    }
    resp.end();
}).listen(5000);