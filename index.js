require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const app = express();
const PORT = process.env.PORT;
const scrapRoutes = require("./routes/scrap.route");

// for db
connectDB();

// routes
app.use("/scrap", scrapRoutes);

app.listen(PORT, () => {
  console.log(`server start at port ${PORT}`);
});
