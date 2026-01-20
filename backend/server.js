import express from "express";
const app = express();

// import { pool } from "./db";

import dotenv from "dotenv";
dotenv.config();

import { neon } from "@neondatabase/serverless";
import cors from "cors";

const port = 3000;

app.use(cors());
app.use(express.json());

import authRoutes from "./routes/auth.routes.js";
app.use("/api/auth", authRoutes);

app.get("/", async (req, res) => {
  try {
    const data = await pool.query("SELECT * FROM mentor");
    res.status(200).send(data.rows);
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.post("/signup", async (req, res) => {
  const { fullname, email, password } = req.body;

  try {
    await pool.query("INSERT INTO schools(name , address), VALUES($1, $2)", [
      name,
      location,
    ]);
    res.status(200).send({ message: "successfully added child" });
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});

app.get("/setup", async (req, res) => {
  try {
    await pool.query(
      "CREATE TABLE schools(id SERIAL PRIMARY KEY, name VARCHAR(100), address VARCHAR(100) )",
    );
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
});
app.listen(port, () => {
  console.log(` server listening on port ${port}`);
});
