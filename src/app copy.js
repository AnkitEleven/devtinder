const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Namaste Akshay!");
});

app.get("/user", (req, res) => {
  res.send({firstName: "Ankit", lastName: "Rina"});
});


app.post("/user", (req, res) => {

  console.log("Post request received at /user");
  res.send({firstName: "Maurrya", lastName: "Ankit"});
});
app.get("/test", (req, res) => {
  res.send("Hello from the server!");
});

app.listen(7777, () => {
  console.log("Server is successfully listening on port 7777...");
});