const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");

const form = (req, res) => {
    res.render('form');
};

const register = async (req, res)=> {
    console.log(req.body);
    const salt = 10;
    
    // Validate password length
    if (req.body.password.length !== 8) {
        return res.status(400).render('form', { message: 'Password must be exactly 8 characters' });
    }
    
    // Validate phone number length
    if (req.body.phoneNumber.toString().length !== 11) {
        return res.status(400).render('form', { message: 'Phone number must be exactly 11 digits' });
    }
    
    try{
        const hashedPassword = await bcrypt.hash(req.body.password, salt);
        req.body.password = hashedPassword;
        const newUser = new userModel(req.body);
        const result = await newUser.save();
        console.log(result);
        res.status(201).render('form', { message: 'User registered successfully!' });
    }catch (err) {
        console.log(err);
        res.status(400).render('form', { message: 'Error registering user' });
    }
};

const login = async (req, res) => {
    try {
        const user = await userModel.findOne({ email: req.body.email });
        if (!user) {
            return res.status(404).render('login', { message: 'User not found' });
        }
        const isPasswordValid = await bcrypt.compare(req.body.password, user.password);
        if (isPasswordValid) {
            res.status(200).render('dashboard', { user: user });
        } else {
            res.status(401).render('login', { message: 'Invalid password' });
        }
    } catch (err) {
        console.log(err);
        res.status(500).render('login', { message: 'Error during login' });
    }
};

module.exports = { form, register, login };