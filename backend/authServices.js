import bcrypt from "bcrypt";
import { pool } from "./db/index.js";

export async function createUser({ name, email, password }) {
  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (name, email, password)
     VALUES ($1, $2, $3)
     RETURNING id, name, email, role`,
    [name, email, hashedPassword],
  );

  return result.rows[0];
}
