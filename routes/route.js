const express=require("express");

const router=express.Router();

const userController=require("../controllers/Auth.js");

router.post("/register",userController.registerUser);

router.post("/login",userController.loginUser);

router.post("/save",userController.saveUserData);

module.exports=router;