// This is just an example to show how a vulnerable api looks and we will secure this api , you can see that in index.ts file

import express from "express";
const app = express();

let users = [
    {id:1,name:"Abhilash",email:"abhilash15@gmail.com",password:"abhilash123",role:"admin"}
];


//SQL injection vulnerable
app.post("/login",(req,res)=>{
    const {username,password} = req.body;
    const query = `SELECT * FROM users WHERE username = ${username} AND password = ${password} `
});

//NoSql Injection vulnerable

app.post("/api/users",(req,res)=>{
    // db.users.find(req.body);
})

//XSS Vulnerable

app.get("/search",(req,res)=>{
    res.send(`<h1>Welcome ${req.query.q}</h1>`);
})

//No rate limiting 

app.post("/admin/delete-all",(req,res)=>{

})

// Secrets exposed 

const secret = "mysupersecretkey";

