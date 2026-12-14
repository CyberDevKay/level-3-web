const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");

const getform = (req, res) => {
    res.render("form");
};

const register = async (req, res)=> {
    console.log(req.body);
    const salt = 10;
    try{
        const newUser = new userModel(req.body);
        const result = await newUser.save();
        console.log(result);
    }catch (err) {
        console.log();
    }
}

// const register = async (req, res) =>{
//     try{
//         const newStudent = new userModel(req.body);
//     const result = await newStudent.save();
//     res.render("viewone", { student: result });
//     console.log(req.body);
//     } catch (err) {
//     console.log(err);
//     }
// };

const login = async (req, res) => {
// console.log(req.body);
try {
const user = await userModel.findOne({ email: req.body.email });
if (!user) {
    console.log({ user, message: "user not found" });
    return;
}
const verifyPassword = await bcrypt.compare(
    req.body.password,
    user.password,
);
console.log(verifyPassword);

if (!verifyPassword) {
    console.log({ message: "invalid password" });
}
// we'll return next class with jwt
// read on jsonwebtoken
} catch (err) {
console.log(err);
}
};

const getuser = async (req, res) => {
    try {
    // using .find without a query will return all documents in the collection and will return an array of objects. with a query, it will return an array of objects that match the query.
    const students = await userModel.find();

    console.log(students);
    res.render("table", { students });
    } catch (err) {
    console.log(err);
    }
};

const getdeleteform = (req, res) => {
    res.render("deleteone");
};

const deleteone = async (req, res) => {
    console.log(req.body.email);
    try {
    const deletedata = await userModel.findOneAndDelete({
        email: req.body.email,
    });
    console.log(deletedata);
    res.render('table', { deletedata, students: []});
    } catch (err) {
    console.log(err);
    }
};


module.exports = { register, login, getform, getdeleteform, deleteone, };