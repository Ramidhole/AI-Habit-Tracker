import "dotenv/config"
import express from "express"
import cors from "cors"
import{ connectDB }from "./config/db/js"
import{notFoundt , errrHandler } from "./middleware/errorHandler.js"

const app = express()

