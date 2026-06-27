console.log("Starting new project...");

const express = require("express");

const app = express();


app.use('/test', (req, res) => {

  res.send("Hello, Wol!");
  console.log(`${req.method} ${req.url}`);
  
});


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});