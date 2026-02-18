import cookieParser from 'cookie-parser';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import createError from 'http-errors';
import logger from 'morgan';
import path from 'path';

import indexRouter from './routes/index';
import movieRouter from './routes/movie';
import searchRouter from './routes/search';

const app = express();
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        'img-src': ["'self'", 'https://image.tmdb.org'],
      },
    },
  }),
);

app.use((req: Request, res: Response, next: NextFunction) => {
  // if (String(req.query.api_key) !== '123456789') {
  // res.status(401);
  // res.json('Invalid API Key');
  // } else {
  next();
  // }
});

// Resolve root directory (handles both ts-node dev and compiled dist)
const rootDir = __dirname.endsWith(path.sep + 'dist')
  ? path.join(__dirname, '..')
  : __dirname;

// view engine setup
app.set('views', path.join(rootDir, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(rootDir, 'public')));

app.use('/', indexRouter);
app.use('/movie', movieRouter);
app.use('/search', searchRouter);

// catch 404 and forward to error handler
app.use((_req: Request, _res: Response, next: NextFunction) => {
  next(createError(404));
});

// error handler
app.use(
  (
    err: { status?: number; message: string },
    req: Request,
    res: Response,
    _next: NextFunction,
  ) => {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
  },
);

export default app;
