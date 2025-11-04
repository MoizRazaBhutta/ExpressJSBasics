# Express JS

1. Initial npm project using npm init -y. Use `npm i express` to install express js
2. Also install nodemon as dev depedency for hot restart server
3. Create a devStart script to execute the server js file `nodemon server.js`. This will then do hot reload on every save.

```js

// Basic GET endpoint
app.get('/', (req, res) => {
  res.send('Hello, Express.js!');
});


```

4. Here the get takes 2 arg, 1st is the route in this case it is root and second is the function which takes 3 arg (request, response, next).
5. `res.status(500).send('Internal Server Error');` this is the way we can send the HTTP status with the message.
6. `res.render('index', { title: 'Home Page' });` we can pass the html file from server using this it will look into views/index.html but for this we need a view engine.
7. Install ejs `npm i ejs` it is a view engine
8. Now create a index.ejs file under views and place html
9. `<p> Variable from server: <%= title %></p>` see the <%= varName %> this is a variable which we can pass from server to the page level.
10. Router will have its own routes and it is a clean setup where we can target a specific route and its requests.
11. Middleware expects 3 args req res and next and next is important as it allows to continue the request cycle.
12. To return a static html css and js we can use middlewares too.
13. 

