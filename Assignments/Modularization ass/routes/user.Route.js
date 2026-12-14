const express = require('express');
const {
    register,
    login,
    form,
} = require('../controller/user.controller');

const router = express.Router();

router.get('/user', form);
router.post('/register', register);

router.get("/getlogin", (req, res) => {
    res.render("login");
});
router.post('/login', login);


module.exports = router;
