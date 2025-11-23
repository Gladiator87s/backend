//setup.. kindof like when we set up default tags
const express = require("express")
// active or tell this app to be a variable to be an express server
const app = express()
const router = express.Router()


//making an api using routes
//routes are used to handle broweser request. the look like URLS. The diffrence is that when a browesr request a route, it is dynamicaly handled using a function

router.get("/songs", function(req,res)){
    const song ={
     title: "Uptown Funk",
     artist: "Bruno Mars",
     popularity: 10,
     genre:["funk",  "boogie"]
    }
    res.json(song)
}

//all request that usually use an api start with /api... so the url would be localjost:3000/api/songs
app.use("/api", router)
app.listen(3000)