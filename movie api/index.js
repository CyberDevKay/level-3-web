const express = require('express');
const app = express();
const port = 4500;

const movies = [
    {
        id:"1",
        title:"Elephant Dream",
        year:"2015",
        videoUrl:"https://res.cloudinary.com/ds6wbv5tv/video/upload/v1778695191/samples/elephants.mp4"
    },

    {
        id:"2",
        title:"Boy Dance",
        year:"2028",
        videoUrl:"https://player.cloudinary.com/embed/?cloud_name=ds6wbv5tv&public_id=samples%2Fcld-sample-video"
    },

    {
        id:"3",
        title:"Sea-turtle",
        year:"2023",
        videoUrl:"https://player.cloudinary.com/embed/?cloud_name=ds6wbv5tv&public_id=samples%2Fsea-turtle"
    },

    {
        id:"4",
        title:"Boy and Girl Dance",
        year:"2024",
        videoUrl:"https://player.cloudinary.com/embed/?cloud_name=ds6wbv5tv&public_id=samples%2Fdance-2"
    },

    {
        id:"5",
        title:"Animal Documentary: win or die",
        year:"2014",
        videoUrl:"https://youtu.be/QdzLNwRFGs4?si=QSpQCOKGf2AcP5E-"
    },

    {
        id:"6",
        title:"Alvin and the chipmunks 2",
        year:"2017",
        videoUrl:""
    },

    {
        id:"7",
        title:"Alvin and the chipmunks 3",
        year:"2019",
        videoUrl:""
    },

    {
        id:"8",
        title:"Alvin and the chipmunks 4",
        year:"2021",
        videoUrl:""
    },

    {
        id:"9",
        title:"Beekeeper",
        year:"2025",
        videoUrl:""
    },

    {
        id:"10",
        title:"Black Adam",
        year:"2024",
        videoUrl:""
    },
]
app.get('/', (req, res)=> {
    res.send('Welcome to my first express class')
});

app.get('/dashboard', (req, res) => {
    res.send('Welcome to my API server')
})

app.get('/api', (req, res)=> {
    res.json(movies)
})


app.listen(port, () => {
    console.log(`App is listening on ${port}`);
});