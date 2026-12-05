// Used by sequelize-cli (migrations/seeders). Must stay CommonJS.
require("dotenv").config();

const base = {
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT) || 5432,
  dialect: "postgres",
};

module.exports = {
  development: base,
  test: { ...base, database: `${process.env.DATABASE_NAME}_test` },
  production: base,
};
