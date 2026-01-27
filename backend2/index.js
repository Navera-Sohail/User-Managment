import express from "express";
const app = express();
app.use(express.json());

import cookieParser from "cookie-parser";
app.use(cookieParser());

import dotenv from "dotenv";
dotenv.config();

import { DBconnection } from "./db/dbconnection.js";

import cors from "cors";
import router from "./route/routes.js";
app.use("/api", router);

const port = 5000;

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

DBconnection(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD);

app.listen(port, () => {
  console.log("server running at port 5000✅");
});
