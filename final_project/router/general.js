const express = require('express');
const books = require("./booksdb.js");
const axios = require('axios');
const isValid = require("./auth_users.js").isValid;
const users = require("./auth_users.js").users;
const public_users = express.Router();
const catalogUrl = process.env.BOOKS_API_URL
  || `http://127.0.0.1:${Number(process.env.PORT) || 5000}/internal/books`;

async function sendCatalogResult(path, res, notFoundMessage) {
  try {
    const response = await axios.get(`${catalogUrl}${path}`, {
      timeout: 5000,
      proxy: false
    });
    const result = response.data;
    const hasResults = result && (
      Array.isArray(result) ? result.length > 0 :
        typeof result === 'object' && Object.keys(result).length > 0
    );
    if (!hasResults) {
      return res.status(404).json({ message: notFoundMessage });
    }
    return res.status(200).json(result);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ message: notFoundMessage });
    }
    console.error('Book catalog request failed:', error.message);
    return res.status(502).json({ message: 'Book catalog service is unavailable.' });
  }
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
  return sendCatalogResult('', res, 'No books found.');
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
  return sendCatalogResult(
    `/isbn/${encodeURIComponent(req.params.isbn)}`,
    res,
    'Book not found.'
  );
 });
  
// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
  return sendCatalogResult(
    `/author/${encodeURIComponent(req.params.author)}`,
    res,
    'No books found for that author.'
  );
});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
  return sendCatalogResult(
    `/title/${encodeURIComponent(req.params.title)}`,
    res,
    'No books found with that title.'
  );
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
