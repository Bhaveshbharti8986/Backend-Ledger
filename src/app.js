const express = require('express');
const  ConnectDB=require("./Config/database");
const authRouter=require("./Routes/auth.Routes");
const cookesparser=require("cookie-parser")

const morgan = require("morgan");
 ConnectDB();


const app = express();
app.use(express.json());
app.use(cookesparser())
app.use(morgan(":method :url :status :res[content-length] - :response-time ms"));
app.use("/api/auth",authRouter);




 module.exports = app;