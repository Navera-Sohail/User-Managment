import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

export const pool = new Pool({
  host: "db",
  port: 5432,
  user: "user123",
  password: "navera448899",
  database: "mentora",
});

module.exports = pool;
