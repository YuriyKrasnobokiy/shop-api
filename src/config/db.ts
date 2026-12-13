import { Pool } from "pg";

export const pool = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  database: process.env.PG_NAME,
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
});