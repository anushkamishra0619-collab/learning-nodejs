import express from "express"
const app = express();

app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs");
app.set("views", "./views");

app.get("/add-user", (req, resp) => {
    resp.render("addUser");
})

app.post("/submit-user", (req, resp) => {
    const { name, age, email } = req.body;
    console.log(req.body);
    resp.render("SubmitUser", req.body);
})
app.get("/users",(req,resp)=>{
    const users=["anil","sindhu","sam","peter","bruce"]
    const islogin=true;
    resp.render("users",{users:users,islogin:false});

})

app.listen(3200);
