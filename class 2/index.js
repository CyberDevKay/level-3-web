const express = require('express');
const path = require('path');
const app = express();
const ejs = require('ejs');
const port = 4400;
const users = [];

app.set('views', [path.join(__dirname, 'views'), __dirname]);
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.get('/welcome', (req, res) => {
    res.send('Welcome to my EJS');
});

app.get('/ejs', (req, res) => {
    res.render('index', {name: 'John Doe'});
});

app.get('/signup', (req, res) => {
    res.render('signup');
});

app.get('/signin', (req, res) => {
    res.render('signin');
});

app.get('/signout', (req, res) => {
    res.render('signout');
});

app.get('/form', (req, res) => {
    res.render('form');
});

app.post('/submit', (req, res) => {
    const user = req.body;
    users.push(user);
    res.send('Form submitted successfully');
    console.log(users);
});

app.listen(port, () => {
    console.log(`App is listening on ${port}`);
});

