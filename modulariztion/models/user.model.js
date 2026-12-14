const mongoose = require('mongoose')
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    firstName:{ type: String, required: true, trim: true},
    lastName:{ type: String, required: true, trim: true},
    email:{type: String, required: true, unique: true, trim: true},
    password:{type: String, required: true}
});

userSchema.pre('save', async function(){
    const salt = 10;
    try{
        const rawPassword = this.password;
        console.log(`this is the raw password ${rawPassword}`);
        const hashedPassword = await bcrypt.hash(rawPassword, salt);
        console.log(`this is the hashed password ${hashedPassword}`);

        this.password = hashedPassword;
    }catch(err){
        console.log(err);
        return err;
    }
});


const userModel = mongoose.model("students", userSchema);

module.exports = userModel;