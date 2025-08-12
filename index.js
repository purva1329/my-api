const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const routes=require("./routes/userRoutes")

dotenv.config();
const app = express();
app.use(express.json());

app.use('/api/users',routes)

console.log("Hello");

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("Connected to MongoDB");
  app.listen(process.env.PORT,() => {

    console.log(`app listening on port ${process.env.PORT}`)
  })
}).catch((err) => {
  console.error("Error connecting to MongoDB:", err);
});