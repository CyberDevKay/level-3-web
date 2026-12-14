// const name = 'Ogunfiditimi Kehinde'
// console.log(name);

// let x = 5
// let y = 5
// let multiple = x * y
// console.log(`The multiple of ${x} and ${y} is ${multiple}`);

const express = require('express');
const app = express();
const port = 4500;

const students = [
    {
        id: "1",
        name: "Seun",
        course: "Social Engineering",
        age: 20,
        school: "SQI"
    },

    {
        id: "2",
        name: "Seyi",
        course: "Social media management",
        age: 22,
        school: "SQI"
    },

    {
        id: "3",
        name: "Sola",
        course: "Cyber Security",
        age: 20,
        school: "SQI"
    },

    {
        id: "4",
        name: "Oluwaseun",
        course: "Web Development",
        age: 20,
        school: "SQI"
    },

    {
        id: "5",
        name: "Shade",
        course: "Social Engineering",
        age: 23,
        school: "SQI"
    },

    {
        id: "6",
        name: "Bola",
        course: "Robotics",
        age: 25,
        school: "SQI"
    },

    {
        id: "7",
        name: "Bolu",
        course: "Data Analytics",
        age: 20,
        school: "SQI"
    },

    {
        id: "8",
        name: "Kayode",
        course: "AI",
        age: 21,
        school: "SQI"
    },

    {
        id: "9",
        name: "Ade",
        course: "Data Analytics",
        age: 20,
        school: "SQI"
    },

    {
        id: "10",
        name: "Tayo",
        course: "Cyber Security",
        age: 20,
        school: "SQI"
    }
]
app.get('/', (req, res)=> {
    res.send('Welcome to my first express class')
})

// app.get('/about', (req, res) => {
//     res.sendFile(__dirname + '/index.html');
//     console.log(__dirname);
// })

app.get('/dashboard', (req, res) => {
    res.send('Welcome to my API server')
})

app.get('/api', (req, res)=> {
    res.json(students)
})

app.listen(port, () => {
    console.log(`server is running on ${port}`);
    
});