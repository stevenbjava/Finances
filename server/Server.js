// Imported Packages

import express from "express";
import http from "http";
import path from "path";
import fs from "fs";
import bodyParser from "body-parser";
import multer from "multer";
import os from "os";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import pdfkit from "pdfkit";
import jwt from "jsonwebtoken";
import winston from "winston";
import bcrypt from "bcrypt";
import { fileURLToPath } from "url";

// Parseq for handling asynchronous functions
import parseq from "./parseq/parseq.js";

// Utilities
import AuthenticationUtilities from "./utilities/AuthenticationUtilities.js";
import DateUtilities from "./utilities/DateUtilities.js";

// MongoDB Database Collections

import UserCollection from "./collections/UserCollection.js";
import UtilityCollection from "./collections/UtilityCollection.js";

// Controllers

import UserController from "./controllers/UserController.js";
import UtilityController from "./controllers/UtilityController.js";

const app = express();

//formula to create a secret for jwt: require('crypto').randomBytes(64).toString('hex');

const Configuration = {
  jwt,
  saltRounds: 10,
  secret: process.env.SECRET,
  secret:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE1OTc4NzgwMDcsImRhdGEiOiJmb29iYXIiLCJpYXQiOjE1OTc4NzQ0MDd9.e1BRAJYWeLVYxdzpBd6r9OQgDfnKhd_swhhO9Uz4f2k",
  expiration: Math.floor(Date.now() / 1000) + 60 * 60, // Json Web Token expires in 1 hours
  port: 3000,
  mongoPort: 27017,
  hostname: "localhost",
  platform: os.platform(),
};

// Logging

const LOGGER_LEVEL = "debug"; // debug for debugging and warn for production

const logger = winston.createLogger({
  level: LOGGER_LEVEL,
  //format: winston.format.json(),
  format: winston.format.simple(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: "logs/error.log",
      level: "warn",
    }),
    new winston.transports.File({ filename: "logs/combined.log" }),
  ],
});

// Utilities

const dateUtilities = DateUtilities(logger);
const authenticationUtilities = AuthenticationUtilities(bcrypt, Configuration);

// MongoDB

mongoose.connect(
  `mongodb://${Configuration.hostname}:${Configuration.mongoPort}/finances`,
  { useNewUrlParser: true, useUnifiedTopology: true }
);

const userCollection = UserCollection(
  mongoose,
  dateUtilities,
  authenticationUtilities,
  logger
);

const utilityCollection = UtilityCollection(mongoose, dateUtilities, logger);

app.set("port", Configuration.port);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "..", "dist")));

app.use(bodyParser.json()); // to support JSON-encoded bodies
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
); // to support URL-encoded bodies

// Routers

const userRouter = express.Router();
const utilityRouter = express.Router();

app.use(userRouter);
app.use(utilityRouter);

const initialize = () => {};

http.createServer(app).listen(Configuration.port, () => {
  console.log(
    `Express started on http://${Configuration.hostname}:${Configuration.port} on ${Configuration.platform} platform; press Ctrl-C to terminate.`
  );
  initialize();
});

// Controllers

const userParams = {
  userRouter,
  userCollection,
  authenticationUtilities,
  parseq,
};

UserController(userParams);

const utilityParams = {
  utilityRouter,
  utilityCollection,
  authenticationUtilities,
  parseq,
};

UtilityController(utilityParams);
