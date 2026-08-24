const express=require("express")
const authMiddleware=require("../middlewares/auth.middleware");
const createAccount = require("../controllers/account.controller");


const router=express.Router();


router.post("/create-account",authMiddleware.authMiddleware,createAccount.createAccountController);


module.exports=router;