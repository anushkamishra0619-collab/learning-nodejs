const fs=require("fs");
fs.writeFileSync("files/apple.text","This is a fruit");
fs.writeFileSync("files/banana.text","This is a yellow fruit");
fs.unlinkSync("files/apple.text");
fs.writeFileSync("files/apple.text","This is a fruit");
const data=fs.readFileSync("files/apple.text","utf-8");
console.log(data);
fs.appendFileSync("files/apple.text"," and this is good for health");

