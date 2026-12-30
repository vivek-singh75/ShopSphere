const mongoose  = require("mongoose")


const cartSchema  = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true

    },
    productId:{
        type : String,
        required : true
    },
    quantity : {
        type : Number,
        min : 1,
        required : true
    },
    brand : {
        type : String ,

    },
    price :{
        type : Number ,
        required : true 
    },
    discountPercentage:{
        type : Number ,
        
    },
    thumbnail : {
        type : String ,
        required : true
    },
    title : {
        type : String ,

    },

}, { timestamps: true });


const cartModel = mongoose.model("userCart" , cartSchema);

module.exports = cartModel


// '[{
// "_id":"6ad84a95752a895a6f608dda",
// "brand":"generic",
// "price":49.5,
// "discountPercentage":14.92,
// "thumbnail":"https://cdn.dummyjson.com/product-images/groceries/water/thumbnail.webp",
// "title":"Water",
// "quantity":1
// }]'