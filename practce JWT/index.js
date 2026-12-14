const express = require('express');
const app = express();
require("dotenv").config();
const userRouter = require("./routes/user.router")
const mongoose = require("mongoose")
const cors = require("cors");

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use ("/api/user", userRouter);

const port = process.env.PORT
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI, {dbName:'users'}).then(() => {
    console.log("DB connected");
}).catch((err) => {
    console.log(err);
});

app.listen(port, () => {
    console.log((`App listening on port ${port}`));
    
})