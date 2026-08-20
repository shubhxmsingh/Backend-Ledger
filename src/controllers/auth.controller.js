const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function userSignupController(req, res) {
  const { name, email, password } = req.body;

  const isAlreadyRegistered = await userModel.findOne({
    email: email,
  });

  if (isAlreadyRegistered) {
    return res.status(401).json({
      message: "already registered",
    });
  }
  try {
    const user = await userModel.create({
      name,
      email,
      password,
    });

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
    );

    res.cookie("token", token);

    return res.status(201).json({
      message: "user signed-up successfully",
      user,
    });
  } catch (err) {
    return err;
  }
}

async function userLoginController(req,res){
    const {email,password}=req.body;
    
    const  user=await userModel.findOne({email:email}).select("+password")
    if(!user){
        return res.status(401).json({
            message:"User not exists,Please Sign-up"
        })
    }
    const isValidPassword=await user.comparePassword(password);
    if(!isValidPassword){
        return res.status(401).json({
            message:"email or password is invalid"
        })
    }
    const token=jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET)
    res.cookie("token",token)

    return res.status(200).json({
        message:"user logged in",
        user:{
            id:user._id,
            name:user.name,
            email:user.email
        }
    })

}

module.exports = { userSignupController,
    userLoginController
 };
