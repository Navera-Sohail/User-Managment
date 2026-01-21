import express from "express";
const app = express();

import dotenv from "dotenv";
dotenv.config();

import { DBconnection } from "./db/dbconnection.js";

import cors from "cors";
import router from "./route/routes.js";

const port = 5000;

app.use(cors());
app.use(express.json());

app.use("/api", router);

DBconnection(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD);

app.listen(5000, () => {
  console.log("server running at port 5000✅");
});
