require('dotenv').config();

require('dotenv').config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dbURL = process.env.MONGODB_URI;
const userRoute = require('./routes/user.Route.js');
const port = 5500;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.send('My people welcome to my DB');
});

app.use('/api', userRoute);

mongoose.connect(dbURL, {dbName: 'appUsers'}).then(() =>{
    console.log('DB connected');
}).catch((err) => {
    console.log(err);
});

app.listen(port, () => {
    console.log(`app is running on ${port}`);
    });
