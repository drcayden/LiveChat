const express = require("express");
const { check, validationResult } = require("express-validator");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("config");
const User = require("../../models/User");
const auth = require("../../middleware/auth");

// route: POST api/auth
// Public access

// Log in the user
// router.post(
//     '/',
//     auth
//     async (req, res) => {
//     }
// );

// module.exports = router;
