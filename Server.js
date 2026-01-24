require("dotenv").config()

const express = require("express");
const db = require('./dataBase')

const app = express();

const bodyParser = require('body-parser');
app.use(bodyParser.json());  // Parses the input data into json format

const PORT = process.env.PORT || 3000


// Just a starting default get route
app.get("/", (req, res)=> res.send("Hi! Welcome to Anindya's Hotel. How can I help you...."))


// Import the router files
const personRoutes = require("./Routes/PersonRoute")
const menuRoutes = require("./Routes/MenuRoute")

// Use the routers
app.use("/person", personRoutes)
app.use("/menu", menuRoutes)


// Setting the port where the server will run
app.listen(PORT, console.log("Server is running at port 3000..."));


