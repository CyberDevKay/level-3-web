const express = require('express');
const app = express();
const port = 4444;
const mongoose = require('mongoose');
const ejs = require('ejs');
const dbURL = 'mongodb+srv://Kenny001:kay001@cluster0.gxyc9uv.mongodb.net/?appName=Cluster0';
const userRoute = require('./routes/user.route');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.send('My people welcome to my DB');
});

app.use('/api', userRoute);

mongoose.connect(dbURL, {dbName: 'users'}).then(() =>{
    console.log('DB connected');
}).catch((err) => {
    console.log(err);
});

app.listen(port, () => {
    console.log(`app is running on ${port}`);
    });
