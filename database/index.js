const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const userModel = require('./models/user.model');
const dbURL = 'mongodb+srv://Kenny001:kay001@cluster0.gxyc9uv.mongodb.net/?appName=Cluster0'

// const dbURL = 'mongodb+srv://Kenny001:kay001@cluster0.gxyc9uv.mongodb.net/users?appName=Cluster0' for dbNAME in connection string

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/form', (req, res) => {
    res.render('form');
});

app.post('/submit', (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    const newStudent = new userModel({ firstName, lastName, email, password });

    newStudent
        .save()
        .then((result) => {
            console.log(result);
            res.render('submit', { firstName, lastName, email });
        })
        .catch((err) => {
            console.log(err);
            res.render('submit', { error: 'Save failed' });
        });
});


app.get('/table', async (req, res) => {
    try{
        // const  students = await userModel.find({ firstName: 'Joseph' });
        // const  students = await userModel.find();
        // const  students = await userModel.find({ email: 'kozodoruzy@mailinator.com'});
        const  students = await userModel.find();
        console.log(students);
        res.render('table', { students });
    }catch(err){
        console.log(err);    
    }
})

app.get('/getone', async(req, res)=> {
    try{
        res.render('viewone', {student: null});
    }catch(err){
        console.log(err);
    }
});

app.post('/getone', async(req, res) => {
    try{
        const student = await userModel.findOne({email: req.body.email,});
        res.render('viewone', {student});
    }catch(err){
        console.log(err);
    }
});

app.get('/edit', (req, res) => {
    res.render('edit');
});

app.post('/edited', async (req, res) => {
    try{
        const editStudent = await userModel.findOneAndUpdate(
            {email: req.body.formerEmail},
            {email: req.body.newEmail}
        );
        console.log(editStudent);
        res.redirect('/table')
    } catch (err) {
        console.log(err);
    }
});

app.get('/deleteone', async(req, res)=> {
    try{
        res.render('deleteone', {student: null, allStudents: null, searched: false});
    }catch(err){
        console.log(err);
    }
});

app.post('/deleteone', async(req, res) => {
    try{
        const student = await userModel.findOne({email: req.body.email,});
        if (student) {
            // Delete the found student immediately
            await userModel.deleteOne({ email: req.body.email });
        }

        // Fetch all remaining students to display
        const allStudents = await userModel.find({});

        res.render('deleteone', { 
            student,           // the deleted student (or null if not found)
            allStudents,       // remaining records
            searched: true 
        });
    }catch(err){
        console.log(err);
    }
});


// ============================================
// 1. UPDATE student by ID - findByIdAndUpdate
// ============================================
app.get('/update', async (req, res) => {
    try {
        res.render('update', { student: null, updated: false, searched: false });
    } catch(err) {
        console.log(err);
    }
});

// First search for the student by ID
app.post('/update/search', async (req, res) => {
    try {
        const student = await userModel.findById(req.body.id);
        res.render('update', { student, updated: false, searched: true });
    } catch(err) {
        res.render('update', { student: null, updated: false, searched: true });
    }
});

// Then update the student
app.post('/update', async (req, res) => {
    try {
        const updated = await userModel.findByIdAndUpdate(
            req.body.id,                          // find by this ID
            {
                firstName: req.body.firstName,    // new values
                lastName:  req.body.lastName,
                email:     req.body.email,
            },
            { new: true }                         // return updated document
        );
        res.render('update', { student: updated, updated: true, searched: false });
    } catch(err) {
        console.log(err);
    }
});

// ============================================
// 2. DELETE student by ID - findByIdAndDelete
// ============================================
app.get('/deletebyid', async (req, res) => {
    try {
        res.render('deletebyid', { student: null, deleted: false });
    } catch(err) {
        console.log(err);
    }
});

app.post('/deletebyid', async (req, res) => {
    try {
        const student = await userModel.findByIdAndDelete(req.body.id);
        res.render('deletebyid', { student, deleted: true });
    } catch(err) {
        console.log(err);
    }
});

// ============================================
// 3. COUNT documents - countDocuments
// ============================================
app.get('/count', async (req, res) => {
    try {
        const total        = await userModel.countDocuments({});
        res.render('count', { total });
    } catch(err) {
        console.log(err);
    }
});

// ============================================
// 4. DISTINCT values of a field - distinct
// ============================================
app.get('/distinct', async (req, res) => {
    try {
        const fields   = ['firstName', 'lastName', 'email'];  // available fields
        res.render('distinct', { values: null, field: null, fields });
    } catch(err) {
        console.log(err);
    }
});

app.post('/distinct', async (req, res) => {
    try {
        const fields  = ['firstName', 'lastName', 'email'];
        const values  = await userModel.distinct(req.body.field);  // get distinct values
        res.render('distinct', { values, field: req.body.field, fields });
    } catch(err) {
        console.log(err);
    }
});


mongoose.connect(dbURL, {dbName:'users'}).then(() => {
    console.log('mongoDb connected');
}).catch((err) => {
    console.log(err);
});

app.listen(port, () => {
    console.log(`app is running on ${port}`);
    });
