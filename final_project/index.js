const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session')
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;
const book_catalog = require('./router/books_catalog.js');

const app = express();
const sessionSecret = process.env.SESSION_SECRET || 'local-coursework-session-secret';

app.use(express.json());

app.use("/customer",session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  }
}))

app.use("/customer/auth/*", function auth(req,res,next){
  const token = req.session.authorization?.accessToken;
  if (!token) {
    return res.status(401).json({ message: 'Please log in before accessing this route.' });
  }

  jwt.verify(token, sessionSecret, { algorithms: ['HS256'] }, (error, user) => {
    if (error) {
      return res.status(401).json({ message: 'Your session is invalid or expired. Please log in again.' });
    }
    req.user = user;
    next();
  });
});
 
const PORT = Number(process.env.PORT) || 5000;

app.use("/internal/books", book_catalog);
app.use("/customer", customer_routes);
app.use("/", genl_routes);

if (require.main === module) {
  app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));
}

module.exports = app;
