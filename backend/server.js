import "dotenv/config";

import dns from "node:dns"
dns.setServers(["8.8.8.8", "1.1.1.1"])
import express from "express";
import cors from "cors";

import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

const corsOptions = {
    origin(origin, callback) {
        if (!origin) return callback(null, true);

        if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions)); // Enable pre-flight for all routes
app.use(express.json({limit: "1mb"}));

  app.get("/user/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() })
  })

  
  app.get("/user/health/status", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() })
  })



app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;



connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });

});

