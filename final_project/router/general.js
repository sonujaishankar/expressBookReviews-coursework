const express = require('express');
const books = require("./booksdb.js");
const isValid = require("./auth_users.js").isValid;
const users = require("./auth_users.js").users;
const public_users = express.Router();

async function findBooks(predicate) {
  const matchingBooks = await Promise.resolve(
    Object.entries(books).filter(([, book]) => predicate(book))
  );
  return Object.fromEntries(matchingBooks);
}

public_users.post("/register", (req,res) => {
  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string' ||
      !username.trim() || !password) {
    return res.status(400).json({ message: 'A username and password are required.' });
  }
  if (isValid(username.trim())) {
    return res.status(409).json({ message: 'This username is already registered.' });
  }
  users.push({ username: username.trim(), password });
  return res.status(201).json({ message: 'User successfully registered. Now you can login.' });
});

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
  return res.status(200).json(await findBooks(() => true));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
  const book = books[req.params.isbn];
  if (!book) {
    return res.status(404).json({ message: 'Book not found.' });
  }
  return res.status(200).json(book);
 });
  
// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author.toLocaleLowerCase();
  return res.status(200).json(await findBooks(
    (book) => book.author.toLocaleLowerCase() === author
  ));
});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title.toLocaleLowerCase();
  return res.status(200).json(await findBooks(
    (book) => book.title.toLocaleLowerCase() === title
  ));
});

//  Get book review
public_users.get('/review/:isbn', async function (req, res) {
  const book = books[req.params.isbn];
  if (!book) {
    return res.status(404).json({ message: 'Book not found.' });
  }
  return res.status(200).json(book.reviews);
});

module.exports.general = public_users;
