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


async function login(req , res) {
    try {
        const {email , password} = req.body;

        if(!email || !password){
            return res.status(409).json({
                success: false,
                message : "Please provide email and password"
            })
        }

        const user  = await userModel.findOne({email});

        if(!user){
            return res.status(404).json({
                success : false,
                message : "user not exist"
            })
        }

            
        const isPassValid  = await bcrypt.compare(password , user.password)

        if(!isPassValid){
            return res.status(409).json({
                success: false,
                message : "Password is not valid"
            })
        }

        const token = jwt.sign({
            userId : user._id
        },process.env.JWT_KEY, {
            expiresIn: "7d"
        });

        res.cookie("token" , token, {
            httpOnly : false,
            secure: false,
            samesite: "/",
            maxAge: 7*24*60*60*100
        })

        res.status(200).json({
            success: true,
            message : "login successfull"
            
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
    createAccount,
    login
}