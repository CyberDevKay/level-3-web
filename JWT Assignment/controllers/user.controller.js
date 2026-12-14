const User = require('../models/User.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const signup = async (req,res) => {
  try{
    console.log(req.body);
    const newInput = new User(req.body);
    const output = await newInput.save();
    res.send({message:"Kudos registered successfully!"})
  } catch (err) {
    console.log({message: err.message});
  }
};

const login = async (req, res) => {
  try{
    console.log(req.body);
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.send({message: "invalid credentials"});

    const verify = await bcrypt.compare(password, user.password);
    if(!verify) return res.send({message: "Invalid credentials"})

    const token = jwt.sign({data: user}, "mySpecialKey"{
      expiresIn: "1000s",
    });
    console.log(token);
    res.send({message:"logged in successful", token: token});
    }catch(err){
    console.log({message: err.message});
  }
}

const dashboard = (req,res)=>{
  
}
module.exports = {
  signup,
  login,
  dashboard,
};
