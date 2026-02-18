import express, { NextFunction, Request, Response } from 'express';
import { movieDetails } from '../data/movieDetails';
import { MovieDetail } from '../data/types';
import { apiBaseUrl, apiKey, imageBaseUrl } from './index';

function requireJSON(req: Request, res: Response, next: NextFunction): void {
  if (!req.is('application/json')) {
    res.json({ msg: 'Content type must be application/json' });
  } else {
    next();
  }
}

const router = express.Router();

router.param('movieId', (_req: Request, _res: Response, next: NextFunction) => {
  console.log('Someone hit a route that used the movieId wildcard!');
  next();
});

// GET /movie/top_rated
router.get('/top_rated', (req: Request, res: Response, _next: NextFunction) => {
  let page = req.query.page as string | undefined;
  if (!page) {
    page = '1';
  }
  const pageNum = parseInt(page, 10) || 1;

  const results = [...movieDetails].sort(
    (a, b) => b.vote_average - a.vote_average,
  );
  const indexToStart = (pageNum - 1) * 20;
  res.json(results.slice(indexToStart, indexToStart + 20));
});

// GET /movie/:movieId
router.get(
  '/:movieId',
  async (req: Request, res: Response, _next: NextFunction) => {
    const movieId = req.params.movieId;
    const response = await fetch(
      `${apiBaseUrl}/movie/${movieId}?api_key=${apiKey}`,
    );
    const data = (await response.json()) as MovieDetail;

    if (!data) {
      res.json({
        msg: 'Movie ID is not found',
        production_companies: [],
      });
    } else {
      // res.json(data);
      res.render('single-movie', {
        title: 'Movie App',
        parsedData: data,
        imageBaseUrl,
      });
    }
  },
);

// POST /movie/:movieId/rating
router.post(
  '/:movieId/rating',
  requireJSON,
  (req: Request, res: Response, _next: NextFunction) => {
    const userRating = (req.body as { value?: number })?.value;
    if (userRating === undefined || userRating < 0.5 || userRating > 10) {
      res.json({ msg: 'Rating must be between .5 and 10' });
    } else {
      res.json({
        msg: 'Thank you for submitting your rating.',
        status_code: 200,
      });
    }
  },
);

// DELETE /movie/:movieId/rating
router.delete(
  '/:movieId/rating',
  requireJSON,
  (_req: Request, res: Response, _next: NextFunction) => {
    res.json({ msg: 'Rating deleted!' });
  },
);

export default router;
