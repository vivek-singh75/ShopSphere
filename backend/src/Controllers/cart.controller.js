const userModel = require("../Schemas/cartModel")
const productModel = require("../Schemas/productModel")

async function cartUpdate(req, res) {
    try {
        const {productId , userId , quantity} = req.body;

        if (!productId && !userId ){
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

        res.status(200).json({
            success : false ,
            productData 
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