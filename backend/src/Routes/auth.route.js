const express = require("express");

const authRouter = express.Router();

const authControllers = require("../Controllers/auth.controller");



authRouter.post("/createAccount" , authControllers.createAccount);



module.exports = authRouter;