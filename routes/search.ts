import express, { NextFunction, Request, Response } from 'express';
import { TmdbMovieListResponse } from '../data/types';
import { imageBaseUrl } from './index';

const apiKey = '1fb720b97cc13e580c2c35e1138f90f8';
const apiBaseUrl = 'https://api.themoviedb.org/3';

const router = express.Router();

// POST /search - handles form submission from navbar (redirects to GET with query)
router.post('/', (req: Request, res: Response) => {
  const query = (req.body.movieSearch || '').trim();
  const cat = req.body.cat || 'movie';
  if (!query) {
    return res.redirect('/');
  }
  const path = cat === 'person' ? '/search/person' : '/search/movie';
  res.redirect(`${path}?query=${encodeURIComponent(query)}`);
});

function queryRequired(req: Request, res: Response, next: NextFunction): void {
  const searchTerm = req.query.query;
  if (!searchTerm) {
    res.json({ msg: 'Query is required.' });
  } else {
    next();
  }
}

router.use(queryRequired);

// GET /search/movie - uses TMDB API
router.get(
  '/movie',
  async (req: Request, res: Response, _next: NextFunction) => {
    const searchTerm = req.query.query as string;
    const url = `${apiBaseUrl}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(searchTerm)}`;
    const response = await fetch(url);
    const data = (await response.json()) as TmdbMovieListResponse;
    if (!data) {
      res.json({ msg: 'No data found.' });
    } else {
      res.render('search-results', {
        title: 'Movie App',
        parsedData: data.results,
        imageBaseUrl,
      });
    }
  },
);

// GET /search/person - uses TMDB API
router.get(
  '/person',
  async (req: Request, res: Response, _next: NextFunction) => {
    const searchTerm = req.query.query as string;
    const url = `${apiBaseUrl}/search/person?api_key=${apiKey}&query=${encodeURIComponent(searchTerm)}`;
    const response = await fetch(url);
    const data = (await response.json()) as TmdbMovieListResponse;
    if (!data) {
      res.json({ msg: 'No data found.' });
    } else {
      res.render('person-results', {
        title: 'Movie App',
        parsedData: data.results || [],
        imageBaseUrl,
      });
    }
  },
);

export default router;
