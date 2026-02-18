"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.imageBaseUrl = exports.nowPlayingUrl = exports.apiBaseUrl = exports.apiKey = void 0;
const express_1 = __importDefault(require("express"));
const movies_1 = require("../data/movies");
exports.apiKey = '1fb720b97cc13e580c2c35e1138f90f8';
exports.apiBaseUrl = 'http://api.themoviedb.org/3';
exports.nowPlayingUrl = `${exports.apiBaseUrl}/movie/now_playing?api_key=${exports.apiKey}`;
exports.imageBaseUrl = 'https://image.tmdb.org/t/p/w300';
const router = express_1.default.Router();
/* GET home page. */
router.get('/', async (_req, res, _next) => {
    const response = await fetch(exports.nowPlayingUrl);
    const data = (await response.json());
    console.log(data);
    const parsedData = data.results.slice(0, 20);
    res.render('index', { title: 'Movie App', parsedData, imageBaseUrl: exports.imageBaseUrl });
});
router.get('/most_popular', (req, res, _next) => {
    let page = req.query.page;
    if (page === undefined) {
        page = '1';
    }
    const pageNum = parseInt(page, 10) || 1;
    const results = movies_1.movies.filter((movie) => movie.most_popular);
    const indexToStart = (pageNum - 1) * 20;
    const pageResults = results.slice(indexToStart, indexToStart + 19);
    res.json({
        page: pageNum,
        results: pageResults,
    });
});
exports.default = router;
