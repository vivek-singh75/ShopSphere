const express = require("express");

const authRouter = express.Router();

const authControllers = require("../Controllers/auth.controller");



authRouter.post("/createAccount" , authControllers.createAccount);

authRouter.get("/login" , authControllers.login);



module.exports = authRouter;