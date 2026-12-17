// calls mongoose.connect() to connect to the MongoDB database using the connection string stored in the environment variable MONGO_URI. 
// It also sets some options for the connection, such as useNewUrlParser, useUnifiedTopology, and useCreateIndex. 

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./config/db");

const app = express();
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN,
}));    
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => res.json({ ok: true }));

connectDB().then(() => {
    app.listen(process.env.PORT, () => console.log(`API is running on port ${process.env.PORT}`));
})

