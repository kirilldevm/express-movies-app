"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const http_errors_1 = __importDefault(require("http-errors"));
const morgan_1 = __importDefault(require("morgan"));
const path_1 = __importDefault(require("path"));
const index_1 = __importDefault(require("./routes/index"));
const movie_1 = __importDefault(require("./routes/movie"));
const search_1 = __importDefault(require("./routes/search"));
const app = (0, express_1.default)();
app.use((0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            ...helmet_1.default.contentSecurityPolicy.getDefaultDirectives(),
            'img-src': ["'self'", 'https://image.tmdb.org'],
        },
    },
}));
app.use((req, res, next) => {
    // if (String(req.query.api_key) !== '123456789') {
    // res.status(401);
    // res.json('Invalid API Key');
    // } else {
    next();
    // }
});
// Resolve root directory (handles both ts-node dev and compiled dist)
const rootDir = __dirname.endsWith(path_1.default.sep + 'dist')
    ? path_1.default.join(__dirname, '..')
    : __dirname;
// view engine setup
app.set('views', path_1.default.join(rootDir, 'views'));
app.set('view engine', 'ejs');
app.use((0, morgan_1.default)('dev'));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: false }));
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.static(path_1.default.join(rootDir, 'public')));
app.use('/', index_1.default);
app.use('/movie', movie_1.default);
app.use('/search', search_1.default);
// catch 404 and forward to error handler
app.use((_req, _res, next) => {
    next((0, http_errors_1.default)(404));
});
// error handler
app.use((err, req, res, _next) => {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};
    res.status(err.status || 500);
    res.render('error');
});
exports.default = app;
