const userModel = require("../Schemas/userModel");
const bcrypt = require("bcryptjs");
const jwt  = require("jsonwebtoken")


async function createAccount(req, res) {
    try {
        const {name  , email , mobile , password} = req.body;

        if(!name || !email || !mobile || !password){
            return res.status(401).json({
                success : false ,
                message : "Please Enter all Information"
            })
        }
        
        const isUserAllreadyExist = await userModel.findOne({
        $or: [
            { mobile },
            { email }
        ] 
        });

        if (isUserAllreadyExist) {
            return res.status(400).json({
                message: "user allredy exist, Please login"
            });
        }

        const hash  = await bcrypt.hash(password , 10);

        const user  = await userModel.create({
            name,
            email ,
            mobile ,
            password: hash
        });

        if(!user){
            return res.status(500).json({
                success : false ,
                message : "user not created "
            })
        }

        res.status(201).json({
            success: true ,
            user: {
                name : user.name,
                email :  user.email,
                mobile : user.mobile
            }
        })


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success : false ,
            message : error.message
        })
    }
}






module.exports = {
    createAccount
}