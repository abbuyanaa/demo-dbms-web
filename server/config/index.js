const env = process.env.NODE_ENV || 'development';
const isDev = env === 'development';

const config = {
  development: {
    isDev,
    COOKIE_SECRET: process.env.COOKIE_SECRET,
    SERVER_PROTOCOL: process.env.SERVER_PROTOCOL,
    SERVER_PORT: process.env.SERVER_PORT,
    ORIGIN_HOST_PORT: process.env.DEV_ORIGIN_HOST_PORT,
    user: process.env.DEV_DB_USERNAME,
    password: process.env.DEV_DB_PASSWORD,
    host: process.env.DEV_DB_HOST,
    port: process.env.DEV_DB_PORT,
    database: process.env.DEV_DB_DATABASE,
    connectionTimeoutMillis: 30000,
    idleTimeoutMillis: 10000,
    keepAlive: true,         
    encrypt: false, // Setting the TLS ServerName to an IP address is not permitted by RFC 6066.
    max: 100,
  },
  production: {
    isDev,
    COOKIE_SECRET: process.env.COOKIE_SECRET,
    SERVER_PROTOCOL: process.env.SERVER_PROTOCOL,
    SERVER_PORT: process.env.SERVER_PORT,
    ORIGIN_HOST_PORT: process.env.ORIGIN_HOST_PORT,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
    connectionTimeoutMillis: 30000,
    idleTimeoutMillis: 10000,
    keepAlive: true,         
    encrypt: false, // Setting the TLS ServerName to an IP address is not permitted by RFC 6066.
    max: 100,
  },
};

module.exports = config[env];
