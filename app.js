//setup.. kindof like when we set up default tags
const express = require("express");
//have to use cors to host fornt end and back end
var cors = require("cors");
// active or tell this app to be a variable to be an express server

const bodyParser = require("body-parser");
const Song = require("./models/songs");
var cors = require('cors') 


const app = express();
app.use(cors());

app.use(bodyParser.json());
const router = express.Router();
//grab all the songs in a database
router.get("/songs",async(req,res)=>{
try{
    const songs =await Song.find({})
    res.send(songs)
    console.log(songs)
}
catch(err){
    console.log(err)
}
})

//grab a single
router.get("/songs/:id", async (req,res)=>{
    try{
        const song = await Song.findById(req.params.id)
        res.json(song)
    }
    catch{
        res.status(400).send(err)
    }
})


router.post("/songs",async(req,res)=>{
    try{
        const song = await new Song(req.body)
        await song.save()
        res.status(201).jason(song);
        console.log(song);
    }
    catch(err){
        res.status(400).send(err);
    }
})

router.put("/songs/:id", async(req,res)=>{
    try{
        const song =req.body
        await Song.updateOne({_id: req.params.id},song)
        console.log(song)
        res.sendStatus(204)

    }
    catch(err){
        if(err){
            res.status(400).send(err)
        }
    }
})



//making an api using routes
//routes are used to handle broweser request. the look like URLS. The diffrence is that when a browesr request a route, it is dynamicaly handled using a function

// router.get("/songs", function(req,res) {
//     const songs = [
//         {
//      title: "We Found Love",
//      artist: "Rihanna",
//      popularity: 10,
//      relaseDate: new Date(2011,9,22),
//      genre:["electro house"]
//     },
//     {
//      title: "Happy",
//      artist: "Pharrell Williams",
//      popularity: 10,
//      relaseDate: new Date(2013,11,21),
//      genre:["soul",  "new soul"]
//     }
// ];
//     res.json(songs)
// })

//all request that usually use an api start with /api... so the url would be localjost:3000/api/songs
app.use("/api", router);
app.listen(3000);
