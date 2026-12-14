const express = require('express');
const app = express();
require('dotenv').config();
const ejs = require('ejs');

const port = process.env.port;
console.log(port);
const userRoute = require('./routes/user.route');


app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use('/api', userRoute);


app.get('/api/user', (req, res) => {
    res.send('My people welcome to my DB');
});

app.listen(port, () => {
    console.log(`app is running on ${port}`);
    });