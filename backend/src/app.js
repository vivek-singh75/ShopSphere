const express = require("express");

const app = express();
const cors  =require("cors")
const cookieParser = require("cookie-parser");


app.use(express.json())
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173",
    "https://vivek-singh75.github.io"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

const authRouter= require("./Routes/auth.route");
const productRouter = require("./Routes/product.route");
const cartRouter = require("./Routes/cart.route");


app.use("/api" , productRouter);

app.use("/api/auth" , authRouter);
app.use("/api/cart" , cartRouter);


module.exports = app