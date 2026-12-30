const express = require("express");

const cartRouter  = express.Router();

const authMiddleware = require("../middleware/authmiddleware")
const cartController  = require("../Controllers/cart.controller");


cartRouter.post("/addToCart" ,authMiddleware, cartController.cartUpdate);





module.exports = cartRouter;
