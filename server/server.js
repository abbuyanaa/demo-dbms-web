const path = require('path');
const express = require('express');
// const session = require('express-session');
// const createLocaleMiddleware = require('express-locale');
// const pgSession = require('connect-pg-simple')(session);
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// const passport = require('passport');
// const morgan = require('morgan');
// const hpp = require('hpp');
// const helmet = require('helmet');

const { customConsoleLog, customConsoleError } = require('./utils/console');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const { isDev, SERVER_PROTOCOL, SERVER_PORT, ORIGIN_HOST_PORT, COOKIE_SECRET } = require('./config');

customConsoleLog('\u001b[38;5;208m---------------Server Starting---------------\u001b[0m');

const pool = require('./db/pool');


pool.connect((err, client, release) => {
  /* Database Connection Test */
  if (err) {
    customConsoleError('Database Connection Error');
    customConsoleError(err.message);
    return;
  }
  release();
  // if (client) release();
  customConsoleLog('\u001b[36m>> Database Config\u001b[0m');
  customConsoleLog(`\u001b[36m - host:port : ${client.host}:${client.port}\u001b[0m`);
  customConsoleLog(`\u001b[36m - database : ${client.database}\u001b[0m`);
  customConsoleLog(`\u001b[36m - user : ${client.user}\u001b[0m`);

  /* App & Server */
  const app = express();
  // app.use(express.urlencoded({ extended: true }));
  // app.use(express.json());
  // app.use(express.urlencoded({
  //   extended: true,
  //   limit: '50mb',
  // }));

  // app.use(express.json({
  //   limit: '50mb',
  // }));

  // app.use(createLocaleMiddleware({
  //   priority: ['accept-language', 'default'],
  //   default: 'ko-KR',
  // }));

  // if (isDev) {
  //   app.use(morgan('dev'));
  // } else {
  //   app.use(morgan('combined'));
  //   app.use(helmet());
  //   app.use(hpp());
  // }

  // const corsOrigins = ORIGIN_HOST_PORT
  //   .split('\n');

  // const corsOptions = {
  //   origin: corsOrigins,
  //   // origin: true,
  //   credentials: true,
  // };

  // app.use(cors(corsOptions));
  // app.use(cookieParser(COOKIE_SECRET));

  // const sessionMaxAge = 1000 * 60 * 60 * 8; // 8시간

  // app.set('trust proxy', 1) // trust first proxy
  // const cookieOptions = {
  //   httpOnly: true,
  //   // secure: false,
  //   secure: SERVER_PROTOCOL === 'https',
  //   // maxAge: 1000 * 60, // 1분, 1일 =>1000 * 60 * 60 * 24 * 1
  //   // maxAge: null => 사용자가 브라우저를 닫을 때 쿠키(세션)은 삭제
  //   // rolling : true,
  //   // domain: 'domain.com',
  // };
  // if (SERVER_PROTOCOL === 'https') {
  //   cookieOptions.sameSite = 'none';
  // }
  // app.use(session({
  //   // eslint-disable-next-line new-cap
  //   store: new pgSession({
  //     pool,
  //     tableName: 'user_sessions',
  //     pruneSessionInterval: false,
  //     createTableIfMissing: true,
  //     // 초 단위
  //     ttl: sessionMaxAge / 1000,

  //     // 만료 세션 정리 주기: 초 단위
  //     pruneSessionInterval: 60 * 15,
  //   }),
  //   // name: 'sid',
  //   resave: false,
  //   saveUninitialized: false,
  //   secret: COOKIE_SECRET,
  //   cookie: cookieOptions,
  // }));
  // require('./passport')();
  // app.use(passport.initialize());
  // app.use(passport.session());
  // app.use((req, res, next) => {
  //   // console.log('🌐 [Pre-session] 요청:', req.method, req.url);
  //   next();
  // });
  /* router */
  // logging
  // const logRouter = require('./routes/log');
  // app.use(logRouter);

  const tableRouter = require('./routes/table');

  app.use('/api/v1/table', tableRouter);

  // const errorHandler = require('./middleware/errorHandler');
  // app.use(errorHandler);

  let server;
  if (SERVER_PROTOCOL === 'https') {
    const { readFileSync } = require('fs');
    const httpsOptions = {};
    try {
      httpsOptions.key = readFileSync(path.join(__dirname, './private.pem'));
      httpsOptions.cert = readFileSync(path.join(__dirname, './public.pem'));
    } catch (error) {
      customConsoleError(error);
      process.exit(-1);
    }
    server = require('https').createServer(httpsOptions, app);
  } else {
    server = require('http').createServer(app);
  }
  server.listen(SERVER_PORT, () => {
    customConsoleLog(`\x1b[38;5;208m${SERVER_PROTOCOL.toUpperCase()} Server Running at`, `\u001b[3m\u001b[4m${SERVER_PROTOCOL}://localhost:${SERVER_PORT}\u001b[0m`);
  });
});
