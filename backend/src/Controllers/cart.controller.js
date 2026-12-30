const cartModel = require("../Schemas/cartModel");
const userModel = require("../Schemas/cartModel")
const productModel = require("../Schemas/productModel");


async function cartUpdate(req, res) {
    try {
        const {productId , quantity} = req.body;
        const userId = req.user?.userId

        if (!userId ){
            return res.status(403).json({
                message : "user information is not provided",
                success : false 
            })
        }
        if (!productId ){
            return res.status(403).json({
                message : "Information is missing",
                success : false 
            })
        }

        if (!quantity){
            return res.status(403).json({
                message : "Quantity is missing",
                success : false 
            })
        }

        const productData = await productModel.findById(productId)
            .select("title price brand discountPercentage thumbnail")

        if (!productData){
            return res.status(404).json({
                message : "product is not availble",
                success : false 
            })
        }

        const addInCart = await cartModel.create(
            {   userId : userId,
                productId: productData._id,
                title: productData.title,
                price: productData.price,
                discountPercentage: productData.discountPercentage,
                brand: productData.brand,
                thumbnail : productData.thumbnail,
                quantity: quantity
            }); 

        res.status(200).json({
            success : true ,
            addInCart 
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message : error.message,
            success : false 
        })
        
    }
    
}


module.exports = {
    cartUpdate
}