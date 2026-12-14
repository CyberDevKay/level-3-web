const express = require('express');
const {getHello} = require('../controller/user.controller');

const router = express.Router();

router.get("/gethello", getHello);

module.exports = router;