"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const movieDetails_1 = require("../data/movieDetails");
const index_1 = require("./index");
function requireJSON(req, res, next) {
    if (!req.is('application/json')) {
        res.json({ msg: 'Content type must be application/json' });
    }
    else {
        next();
    }
}
const router = express_1.default.Router();
router.param('movieId', (_req, _res, next) => {
    console.log('Someone hit a route that used the movieId wildcard!');
    next();
});
// GET /movie/top_rated
router.get('/top_rated', (req, res, _next) => {
    let page = req.query.page;
    if (!page) {
        page = '1';
    }
    const pageNum = parseInt(page, 10) || 1;
    const results = [...movieDetails_1.movieDetails].sort((a, b) => b.vote_average - a.vote_average);
    const indexToStart = (pageNum - 1) * 20;
    res.json(results.slice(indexToStart, indexToStart + 20));
});
// GET /movie/:movieId
router.get('/:movieId', async (req, res, _next) => {
    const movieId = req.params.movieId;
    const response = await fetch(`${index_1.apiBaseUrl}/movie/${movieId}?api_key=${index_1.apiKey}`);
    const data = (await response.json());
    if (!data) {
        res.json({
            msg: 'Movie ID is not found',
            production_companies: [],
        });
    }
    else {
        // res.json(data);
        res.render('single-movie', {
            title: 'Movie App',
            parsedData: data,
            imageBaseUrl: index_1.imageBaseUrl,
        });
    }
});
// POST /movie/:movieId/rating
router.post('/:movieId/rating', requireJSON, (req, res, _next) => {
    const userRating = req.body?.value;
    if (userRating === undefined || userRating < 0.5 || userRating > 10) {
        res.json({ msg: 'Rating must be between .5 and 10' });
    }
    else {
        res.json({
            msg: 'Thank you for submitting your rating.',
            status_code: 200,
        });
    }
});
// DELETE /movie/:movieId/rating
router.delete('/:movieId/rating', requireJSON, (_req, res, _next) => {
    res.json({ msg: 'Rating deleted!' });
});
exports.default = router;
