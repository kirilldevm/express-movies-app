import express, { NextFunction, Request, Response } from 'express';
import { movies } from '../data/movies';
import { TmdbMovieListResponse } from '../data/types';

export const apiKey = '1fb720b97cc13e580c2c35e1138f90f8';
export const apiBaseUrl = 'http://api.themoviedb.org/3';
export const nowPlayingUrl = `${apiBaseUrl}/movie/now_playing?api_key=${apiKey}`;
export const imageBaseUrl = 'https://image.tmdb.org/t/p/w300';

const router = express.Router();

/* GET home page. */
router.get('/', async (_req: Request, res: Response, _next: NextFunction) => {
  const response = await fetch(nowPlayingUrl);
  const data = (await response.json()) as TmdbMovieListResponse;
  console.log(data);
  const parsedData = data.results.slice(0, 20);
  res.render('index', { title: 'Movie App', parsedData, imageBaseUrl });
});

router.get(
  '/most_popular',
  (req: Request, res: Response, _next: NextFunction) => {
    let page = req.query.page as string | undefined;
    if (page === undefined) {
      page = '1';
    }
    const pageNum = parseInt(page, 10) || 1;

    const results = movies.filter((movie) => movie.most_popular);
    const indexToStart = (pageNum - 1) * 20;
    const pageResults = results.slice(indexToStart, indexToStart + 19);

    res.json({
      page: pageNum,
      results: pageResults,
    });
  },
);

export default router;
