const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.schema({
    firstName: {type: String, required: true},
    secondName: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
});

userSchema.pre("save", async function () {
    try{
        const salt_rounds = 10;
        const rawPassword = this.password
        const hashedPassword = await bcrypt.hash(rawPassword, salt_rounds);
        this.password = hashedPassword;
        console.log(this.password, hashedPassword);
        
    }catch(err){
        console.log(err);
    }
});

const user = mongoose.model("User", userSchema);

module.exports = user;