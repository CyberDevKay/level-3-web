const mongoose = require('mongoose')
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    firstName:{ type: String, required: true, trim: true},
    lastName:{ type: String, required: true, trim: true},
    phoneNumber:{ type: Number, required: true, unique: true, trim: true, max: 99999999999},
    email:{type: String, required: true, unique: true, trim: true},
    password:{type: String, required: true, maxlength: 8}
});


const userModel = mongoose.model("App User", userSchema);

module.exports = userModel;