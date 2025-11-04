const express = require('express');
const router = express.Router();
  const users = [
    'Moiz','Ali','Ahmed'
];
// We can move this into a separate file and import it here for better structure
router.get('/', (req, res) => {
    console.log(req.query.name)
    res.json([
        { name: 'Moiz', age: 21 },
        { name: 'Ali', age: 22 },
        { name: 'Ahmed', age: 23 },
    ]);
});

// Keep /new above as it can conflict with /:id
router.get('/new', (req, res) => {
    res.render("users/new",{firstName:"Moiz"});
});

router.post('/', (req, res) => {
    const firstName = req.body.firstName;
    users.push(firstName);
    res.redirect(`/users/${users.length - 1}`);    
});

// router.get('/:id', (req, res) => {
//     const userId = req.params.id;
//     res.send(`Get user with ID: ${userId}`);
// });

// router.put('/:id', (req, res) => {
//     const userId = req.params.id;
//     res.send(`Update user with ID: ${userId} via PUT`);
// });

// router.delete('/:id', (req, res) => {
//     const userId = req.params.id;
//     res.send(`Delete user with ID: ${userId} via DELETE`);
// });

// The above get put and delete can be combined into one
router.route('/:id')
    .get((req, res) => {
        console.log(`User is ${req.id}`); // Accessing the param set in router.param
        const userId = req.params.id;
        res.send(`Get user with ID: ${userId}`);
    })
    .put((req, res) => {
        const userId = req.params.id;
        res.send(`Update user with ID: ${userId} via PUT`);
    })
    .delete((req, res) => {
        const userId = req.params.id;
        res.send(`Delete user with ID: ${userId} via DELETE`);
    });

  
// To run any function if the param is id
router.param('id', (req, res, next, id) => {
    // Set req property and retrieve from get request
    req.id = users[id];
    console.log(`User ID param received: ${id}`);
    next();
});

// Param is like a middleware that runs before the route handler when the specified param is present in the route
// In order to run the actual request handler, we need to call next() in the param middleware




module.exports = router;