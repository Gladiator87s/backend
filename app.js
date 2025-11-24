//setup.. kindof like when we set up default tags
const express = require("express")
//have to use cors to host fornt end and back end
var cors =require('cors')
// active or tell this app to be a variable to be an express server
const app = express()
app.use(cors())
const router = express.Router()


//making an api using routes
//routes are used to handle broweser request. the look like URLS. The diffrence is that when a browesr request a route, it is dynamicaly handled using a function

router.get("/songs", function(req,res) {
    const songs = [
        {
     title: "We Found Love",
     artist: "Rihanna",
     popularity: 10,
     relaseDate: new Date(2011,9,22),
     genre:["electro house"]
    },
    {
     title: "Happy",
     artist: "Pharrell Williams",
     popularity: 10,
     relaseDate: new Date(2013,11,21),
     genre:["soul",  "new soul"]
    }
];
    res.json(songs)
})

//all request that usually use an api start with /api... so the url would be localjost:3000/api/songs
app.use("/api", router)
app.listen(3000)