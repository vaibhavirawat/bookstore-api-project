const express = require('express');
const axios = require('axios');

const public_users = express.Router();
public_users.get("/test", function(req, res) {
    res.send("TEST ROUTE WORKING");
  });
let books = {
  "1": {
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    reviews: {}
  },
  "2": {
    title: "Fairy Tales",
    author: "Hans Christian Andersen",
    reviews: {}
  },
  "3": {
    title: "The Divine Comedy",
    author: "Dante Alighieri",
    reviews: {}
  }
};

// Task 1
public_users.get('/', function (req, res) {
  return res.status(200).json(books);
});

// Task 2
public_users.get('/isbn/:isbn', function (req, res) {

  const isbn = req.params.isbn;

  return res.status(200).json(books[isbn]);

});

// Task 3
public_users.get('/author/:author', function (req, res) {

  const author = req.params.author;

  let filteredBooks = {};

  for (let key in books) {
    if (books[key].author === author) {
      filteredBooks[key] = books[key];
    }
  }

  return res.status(200).json(filteredBooks);

});

// Task 4
public_users.get('/title/:title', function (req, res) {

  const title = req.params.title;

  let filteredBooks = {};

  for (let key in books) {
    if (books[key].title === title) {
      filteredBooks[key] = books[key];
    }
  }

  return res.status(200).json(filteredBooks);

});

// Task 5
public_users.get('/review/:isbn', function (req, res) {

  const isbn = req.params.isbn;

  return res.status(200).json(books[isbn].reviews);

});

// Task 10
public_users.get('/asyncbooks', async function(req, res) {

  try {

    const response = await axios.get('http://localhost:3000/');

    return res.status(200).json(response.data);

  } catch (error) {

    return res.status(500).json({
      message: "Error fetching async books"
    });

  }

});

// Task 11
public_users.get('/promise/isbn/:isbn', function(req, res) {

  const isbn = req.params.isbn;

return res.status(200).json(books[isbn]);

});

// Task 12
public_users.get('/promise/author/:author', function(req, res) {

  const author = req.params.author;

  axios.get(`http://localhost:3000/author/${author}`)
    .then((response) => {
      res.status(200).json(response.data);
    })
    .catch(() => {
      res.status(500).json({
        message: "Error fetching author"
      });
    });

});

// Task 13
public_users.get('/promise/title/:title', function(req, res) {

  const title = req.params.title;

  axios.get(`http://localhost:3000/title/${title}`)
    .then((response) => {
      res.status(200).json(response.data);
    })
    .catch(() => {
      res.status(500).json({
        message: "Error fetching title"
      });
    });

});

module.exports.general = public_users;