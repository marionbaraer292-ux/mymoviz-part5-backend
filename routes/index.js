var express = require("express");
var router = express.Router();
var dotenv = require("dotenv");

dotenv.config();

const baseUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.REACT_APP_API_KEY}`;

router.get("/movies", (req, res) => {
  console.log(baseUrl);
  fetch(`${baseUrl}`)
    .then((response) => response.json())
    .then((movies) => {
      console.log(movies);
      res.json({ movies: movies.results });
    });
});

module.exports = router;
