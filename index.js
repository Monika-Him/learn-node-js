// const { log } = require("console");
// const http = require("http");

// //Create Server

// http
//   .createServer((req, res) => {
//     console.log(req.url);
//     console.log(req.method);

//     if (req.url === "/products" && req.method === "GET") {
//       res.end("Get Product  Data");
//     } else if (req.url === "/products" && req.method === "POST") {
//       res.end("Post Product Data");
//     } else if (req.url === "/users" && req.method === "POST") {
//       res.end("Post Users Data");
//     }
//     res.end("Get Users Data");
//   })
//   .listen(3000);

const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const port = process.env.PORT || 8000;
const apiData = require("./data.json");

app.get("/", (req, res) => {
  res.send("Hello from Express Server Live");
});

app.get("/service", (req, res) => {
  res.json(apiData);
});
app.listen(port, () => {
  console.log("Server is running on port 8000");
});
