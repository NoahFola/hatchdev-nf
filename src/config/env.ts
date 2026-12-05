import dotenv from "dotenv";

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT) || 5000,
  DATABASE_HOST: process.env.DATABASE_HOST ?? "localhost",
  DATABASE_PORT: Number(process.env.DATABASE_PORT) || 5432,
  DATABASE_NAME: process.env.DATABASE_NAME ?? "",
  DATABASE_USER: process.env.DATABASE_USER ?? "",
  DATABASE_PASSWORD: process.env.DATABASE_PASSWORD ?? "",
  JWT_SECRET: process.env.JWT_SECRET ?? "",
};
