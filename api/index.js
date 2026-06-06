const express = require("express");
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/ConnectDB.js");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const route = require("./routes/index_routes.js");
const app = express();
const port = process.env.PORT || 5000;

connectDB(process.env.MONGODB_URL);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/uploads", express.static("uploads"));


route(app);


app.listen(port, () => {
  console.log(`✅ Server listening on http://localhost:${port}`);
});

module.exports = app;
