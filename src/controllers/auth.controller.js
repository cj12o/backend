// import { data } from "autoprefixer"
// import { user } from "pg/lib/defaults"

// Steps to register user 
// 1)take some data
// 2)validate the data
// 3)check in DB if user exists
// 4)Saved the new user(At,RT,GT,sendmail)
// 5)user verification =>email
// 6)send resp back to request

import { User } from "../models/user.models.js";
import { Apiresponse } from "../utils/api-response.js";
import { Apierror } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async_handler.js";
import { sendEmail,emailVerificationMailgenContenet,forgotPasswordMailgenContenet } from "../utils/mail.js";
import { use } from "react";
import cookieParser from "cookie-parser";

const generateAccessAndRefreshTokens=async (userId)=>{
    try{
        const user=await User.findById(userId)
        const accessToken=user.generateAccessToken()
        const refreshToken=user.generateRefreshToken()

        //saving refresh token in DB
        user.refreshToken=refreshToken
        await user.save({validateBeforeSave:false})

        return {accessToken,refreshToken}
    }catch(e){
        throw new Apierror(500,"something went wrong while generating access token")
    }
}



const registerUser=asyncHandler(async (req,resp)=>{
    const {email,username,password,role}=req.body  //unpacking

    //if user exists
    const userExists=await User.findOne({
        $or:[{username},{email}]
    })

    if(userExists){
        console.log(userExists)
        throw new Apierror(409,"User already exist",)
    }

    const user=await User.create({ //save the user in db
        email,
        password,
        username,
        isEmailVerified:false
    })

    const {hashedToken,unhashedToken,tokenExpiry}=user.generateTemporaryToken()

    user.emailVerificationToken=hashedToken
    user.emailVerificationExpiry=tokenExpiry
    await user.save({validateBeforeSave:false})

    await sendEmail({
        email:user?.email,
        subject:"please verify your email",
        mailGenContent:emailVerificationMailgenContenet(user.username,`${req.protocol}://${req.get("host")}/api/v1/users/verify-email/${unhashedToken}`)
    })

    const createdUser=await User.findById(user._id).select("-password -refreshToken -emailVerificationToken -emailVerificationExpiry")
    if(!createdUser){
        throw new Apierror(500," Something went wrong while registering user")
    }
    return resp
            .status(200)
            .json(new Apiresponse(200,{user:createdUser},"user has been successfully and Verification email has been sent "))
})
// 1)take data from use
// 2)validate
// 3)if user exists and if password is correct 
// 4)Generate tokens 
// 5)Send tokens in cookies

const loginUser=async (treq,resp)=>{
    const {email,username,password,role}=req.body 
    if(!email){
        throw new Apierror(409,"Email is required")
    }
    const user=await User.findOne({email})
    if(!user){
        throw new Apierror(409,"No such User")
    }
    const isPasswordorrect=await user.isPasswordCorrect(password)
    if(!isPasswordCorrect){
        throw new Apierror(409,"Incorrect password ")
    }

    const {accessToken,refreshToken}=await generateAccessAndRefreshTokens(user._id)

    const logedinUser=await user.select("-password -refreshToken -emailVerificationToken -emailVerificationExpiry")


    const options={
        httpOnly:true,
        secure:true
    }
    return resp
            .status(200)
            .cookie("accessToken",accessToken,options)
            .cookie("refreshToken",refreshToken,options)
            .json(new Apiresponse(200,{
                user:logedinUser,
                accessToken:accessToken,
                refreshToken:refreshToken
            }
            ,"user Succesfully loged in"))
}


export {registerUser,loginUser}
