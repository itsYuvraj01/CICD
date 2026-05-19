const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/db/db');
const User = require('./src/model/UserSchema');
dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
});

app.get("/create-user", async (req, res) => {
  const user = await User.create({
    name: "Yuvraj",
    email: "yuvraj@test.com",
    password: "123456",
  });

  res.json(user);
});