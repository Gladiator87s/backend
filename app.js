//setup.. kindof like when we set up default tags
const express = require("express")
// active or tell this app to be a variable to be an express server
const app = express()

//start web server...app.listen(portnumber,function)
app.listen(3000,function(){
    console.log("listening on port 3000")
})

//making an api using routes
//routes are used to handle broweser request. the look like URLS. The diffrence is that when a browesr request a route, it is dynamicaly handled using a function

// get or a regualr reqest when someone goes to http://localhost:3000/hello. when using a function am a route, we almsot always have a prarameter or handle a repsonse and request
app.get("/hello", function(req,res){
    res.send("<h1>Hello Express</h1>")
})

app.get("/goodbye", function(req,res){
    res.send("<h1>Goodbye Express</h1>")
});