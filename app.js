const express = require('express');
const app=express();
const bcrypt=require('bcrypt');
const cookieParser=require('cookie-parser');



app.get("/", function(req,res){
    res.cookie("name","harshita"); //cookie setting
    res.send("done")
})

app.get("/read", function(req,res){
    console.log(req.cookie)//to read a cookie we use req ex: console.log(req.cookie)
    res.send("read page");
}) //cookie will be automatically attached to this page. not only this to every route cookie will be attached.

app.listen(3000);


