const express = require("express");

const cartRouter  = express.Router();

const cartController  = require("../Controllers/cart.controller");


cartRouter.post("/addToCart" , cartController.cartUpdate);





module.exports = cartRouter;
