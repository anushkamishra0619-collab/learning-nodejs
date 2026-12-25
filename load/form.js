const http=require("http");
http.createServer((req,resp)=>{
    resp.writeHead(200,{"Content-Type":"text/html"});
    if(req.url=="/"){
    resp.write(
        `<form action="/submit" method="post">
        <input type="text" placeholder="Enter your name" name="name"/>
        <input type="text" placeholder="Enter your email" name="email"/>
        <button>submit</button>
        </form>
        `
    )}else if(req.url=="/submit"){
        resp.write("<h1>Data Submitted</h1>")
    }
    resp.end()
}).listen(3200);