function userForm(req,resp){
    resp.write(`<form action="/submit" method="POST">
        <input type="text" name="name" placeholder="Enter Username">
        <input type="text" name="email" placeholder="Enter email">
        <button>Submit</button>
        </form>`);
}
module.exports=userForm;