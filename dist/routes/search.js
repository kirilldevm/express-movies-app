"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const index_1 = require("./index");
const apiKey = '1fb720b97cc13e580c2c35e1138f90f8';
const apiBaseUrl = 'https://api.themoviedb.org/3';
const router = express_1.default.Router();
// POST /search - handles form submission from navbar (redirects to GET with query)
router.post('/', (req, res) => {
    const query = (req.body.movieSearch || '').trim();
    const cat = req.body.cat || 'movie';
    if (!query) {
        return res.redirect('/');
    }
    const path = cat === 'person' ? '/search/person' : '/search/movie';
    res.redirect(`${path}?query=${encodeURIComponent(query)}`);
});
function queryRequired(req, res, next) {
    const searchTerm = req.query.query;
    if (!searchTerm) {
        res.json({ msg: 'Query is required.' });
    }
    else {
        next();
    }
}
router.use(queryRequired);
// GET /search/movie - uses TMDB API
router.get('/movie', async (req, res, _next) => {
    const searchTerm = req.query.query;
    const url = `${apiBaseUrl}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(searchTerm)}`;
    const response = await fetch(url);
    const data = (await response.json());
    if (!data) {
        res.json({ msg: 'No data found.' });
    }
    else {
        res.render('search-results', {
            title: 'Movie App',
            parsedData: data.results,
            imageBaseUrl: index_1.imageBaseUrl,
        });
    }
});
// GET /search/person - uses TMDB API
router.get('/person', async (req, res, _next) => {
    const searchTerm = req.query.query;
    const url = `${apiBaseUrl}/search/person?api_key=${apiKey}&query=${encodeURIComponent(searchTerm)}`;
    const response = await fetch(url);
    const data = (await response.json());
    if (!data) {
        res.json({ msg: 'No data found.' });
    }
    else {
        res.render('person-results', {
            title: 'Movie App',
            parsedData: data.results || [],
            imageBaseUrl: index_1.imageBaseUrl,
        });
    }
});
exports.default = router;
