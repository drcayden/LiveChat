// Function call => middleware => function return
// middleware is the man at the border checking to see if you are authorized to cross over to the next stage
// What we will do is decode the token and check if it is valid
// If it is not valid, we will send a 401
// If it is valid, we will send the user to the next stage

const jwt = require('jsonwebtoken');
const config = require('config');

module.exports = function(req, res, next) {
    const token = req.header('xToken');

    if (!token) {
        return res.status(401).json({ errors: [{ msg: "Token is invalid or not found" }] });
    }

    try {
        const decoded = jwt.verify(token, config.get('jwtSecret'));
        req.user = decoded.user;
        next();
    } catch (err) {
        return res.status(401).json({ errors: [{ msg: "Token is invalid or not found" }] });
    }
}

