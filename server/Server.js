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

import AutoCollection from "./collections/AutoCollection.js";
import BankingCollection from "./collections/BankingCollection.js";
import FoodCollection from "./collections/FoodCollection.js";
import HousingCollection from "./collections/HousingCollection.js";
import TaxCollection from "./collections/TaxCollection.js";
import UserCollection from "./collections/UserCollection.js";
import UtilityCollection from "./collections/UtilityCollection.js";

// Controllers

import AutoController from "./controllers/AutoController.js";
import BankingController from "./controllers/BankingController.js";
import FoodController from "./controllers/FoodController.js";
import HousingController from "./controllers/HousingController.js";
import TaxController from "./controllers/TaxController.js";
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

// Database

const autoCollection = AutoCollection(mongoose, dateUtilities, logger);
const bankingCollection = BankingCollection(mongoose, dateUtilities, logger);
const foodCollection = FoodCollection(mongoose, dateUtilities, logger);
const housingCollection = HousingCollection(mongoose, dateUtilities, logger);
const taxCollection = TaxCollection(mongoose, dateUtilities, logger);
const userCollection = UserCollection(
  mongoose,
  dateUtilities,
  authenticationUtilities,
  logger
);
const utilityCollection = UtilityCollection(mongoose, dateUtilities, logger);

// Routers

const autoRouter = express.Router();
const bankingRouter = express.Router();
const foodRouter = express.Router();
const housingRouter = express.Router();
const taxRouter = express.Router();
const userRouter = express.Router();
const utilityRouter = express.Router();

app.use(autoRouter);
app.use(bankingRouter);
app.use(foodRouter);
app.use(housingRouter);
app.use(taxRouter);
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

const autoParams = {
  autoRouter,
  autoCollection,
  authenticationUtilities,
  parseq,
};

AutoController(autoParams);

const bankingParams = {
  bankingRouter,
  bankingCollection,
  authenticationUtilities,
  parseq,
};

BankingController(bankingParams);

const foodParams = {
  foodRouter,
  foodCollection,
  authenticationUtilities,
  parseq,
};

FoodController(foodParams);

const housingParams = {
  housingRouter,
  housingCollection,
  authenticationUtilities,
  parseq,
};

HousingController(housingParams);

const taxParams = {
  taxRouter,
  taxCollection,
  authenticationUtilities,
  parseq,
};

TaxController(taxParams);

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
