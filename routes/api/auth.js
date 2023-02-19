const express = require("express");
const { check, validationResult } = require("express-validator");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("config");
const User = require("../../models/User");
const auth = require("../../middleware/auth");

// route: GET /api/auth
// Private access

router.get("/", auth, async (req, res) => {
	try {
		const user = await User.findById(req.user.id).select("-password");
		res.json(user);
	} catch (err) {
		console.error(err.message);
		res.status(500).send("Internal Server Error");
	}
});

// route: POST api/auth
// Public access

// Log in the user
router.post(
	"/",
	[
		check("email", "Email required").isEmail(),
		check("password", "Password required").exists(),
	],
	async (req, res) => {
		console.log("req.body", req.body);
		// Save the errors and return them if any
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		// Destructure the body of the request
		const { email, password } = req.body;

		// Try to find the user by email and return it if it exists, otherwise catch and return the error
		try {
			let user = await User.findOne({ email });
			if (!user) {
				return res
					.status(404)
					.json({ errors: [{ msg: "The email or password is incorrect" }] });
			}

			const isMatching = await bcrypt.compare(password, user.password);
			if (!isMatching) {
				return res
					.status(404)
					.json({ errors: [{ msg: "The email or password is incorrect" }] });
			}

			const payload = {
				user: {
					id: user.id,
				},
			};

			jwt.sign(
				payload,
				config.get("jwtSecret"),
				{
					/* expiresIn: 3600 */
				},
				(err, token) => {
					if (err) throw err;
					res.json({ token });
				}
			);
		} catch (err) {
			console.error(err.message);

			res.status(500).send("Internal Server Error");
		}
	}
);

module.exports = router;
