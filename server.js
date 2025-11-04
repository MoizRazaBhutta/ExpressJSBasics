// Configuring the server
const express = require('express');

const app = express();
const PORT = 3000;
// Always use middleware at the top before routes
app.use(logger);

// Starting the server
console.log(`Server is running on http://localhost:${PORT}`);

// Setting EJS as the view engine
app.set('view engine', 'ejs');

// Basic GET endpoint
// app.get('/', (req, res) => {
//     // Send data back to user
//     // res.sendStatus(200);
//     // res.status(500).send('Internal Server Error');
//     // res.send('Hello, Express.js!');

//     // Standard way to send JSON response
//     // res.json({ message: 'Hello, Express.js!' });

//     // Downloading a file
//     // res.download('./server.js');

//     // We can pass a variable to EJS template like this
//     res.render('index', { title: 'Home Page' });
// });

// Static files middleware
app.use(express.static('public'));

// To access the form data in POST request
app.use(express.urlencoded({ extended: true }));

// In specific routes we can have as many middlewares as we want
// This logger will only run for /about route if not defined globally
app.get('/about', logger, (req, res) => {
    res.send('About Page');
});

const userRoutes = require('./routes/users');

// Start with /users for all user routes
app.use('/users', userRoutes);
function logger(req, res, next) {
    console.log(`${req.method} ${req.originalUrl} at ${new Date().toISOString()}`);
    // This will make sure the request proceeds to the next middleware or route handler
    next();
}

// App listening in end because we want all the configurations to be done before server starts
app.listen(PORT);
