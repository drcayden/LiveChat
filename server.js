const express = require('express');
const connectDB = require('./config/db');

// Start the app instance
const app = express();

// Connect to MongoDB
connectDB();

// Set a response for '/'
app.get('/', (req, res) => res.send('<!doctype html><html><head><meta charset="utf-8" /></head><body>API Server Running <p><a href="/tofrontpage">Go to Website</a></p></body></html>'));
// Set a response for '/tofrontpage'
app.get('/tofrontpage', (req, res) => res.setHeader('Location', 'http://127.0.0.1:3000/').status(307).send('<!doctype html><head><meta charset="utf-8" /></head><html><body>Wait...</body></html>'));

// Add a new middleware to the web server
app.use(express.json({extended: false}));

// Define Routes
// app.use('/api/users', require('./routes/api/users'));
// app.use('/api/auth', require('./routes/api/auth'));
// app.use('/api/post', require('./routes/api/post'));

// Set the port of the api server
const PORT = process.env.PORT || 5000;

// Start listening for requests
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
