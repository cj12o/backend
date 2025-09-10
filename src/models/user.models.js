import mongoose, { Schema } from "mongoose";
import { types } from "pg";
import bcrypt from bcrypt
import { password } from "pg/lib/defaults";
import jwt  from "jsonwebtoken";
import crypto from "crypto"

const userSchema=new Schema({
    avtar:{
        type:{
            url:String,//img url
            localPath:String,
        },
        default:{
            url:`https://placehold.co/600x400`,
            localPath:""
        }
    },
    username:{
        type:String,
        required:true,
        unique:true,//ensiures this field is unique
        lowercase:true,
        trim:true,
        index:true,//enable indexing to optimize
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    fullname:{
        type:String,
        trim:true,
    },
    password:{
        type:String,
        //required:true,
        //extra mile
        required:[true,"passwpord needed"]//if no password then we have custom error 
    },
    isEmailVerified:{
        type:Boolean,
        default:false,
    },
    refreshToken:{
        type:String,
    },
    forgotPasswordToken:{
        type:String
    },
    forgotPasswordTokenExpiry:{//since we cannot always have token in our db
        type:Date
    },
    emailVerificationToken:{
        type:String
    },
    emailVerificationExpiry:{
        type:Date
    },
},{
    timestamps:true
})//first obj is all the fields ,second objects are timestamps or timeSeries

//whenever we pass on data this preHook will run ,like 
// when we change Avaratar then password will get get 
// once  again encrypted
userSchema.pre("save",async function(next){                           ///SPECIAL NOTICE =>here we have to use normal fn as 
    if(!this.isModified("password")) return next()                    //in arrow function we cannot get context of password in arrow function 
    this.password= await bycrpt.hash(this.password,10)                 //refer to example\ArrowVsRegular.js
    next()
})

// note here 
//(its not) next =>which is express middleware which passes control to next middleware or to errorHandler 
// it is a callback provided by moongose It tells Mongoose “I’m done with my async/sync work,
//  continue with the next step (like saving the document)”.

//If you forget to call next(), the save operation never finishes (because Mongoose thinks you’re still doing work).


//--------------------Check password given is correct or not (its part of Userschema)----------------------------------------------------------------------------------------------
UserSchema.methods.isPasswordCorrect= async function(password){
    return await bycrpt.compare(password,this.password)
}




//LEARNING--------------------------------------------------
// HOW Schema is Written 
// HOW hooks are Written
// HOW methods are Written

//DIAGRAM=> diagrams\user.models.drawio


UserSchema.methods.generateAccessToken=function (){
    const token=jwt.sign(
    {
        _id:this._id,
        email:this.email,
        username:this.username

    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRY
    })
    return token
}

UserSchema.methods.generateRefreshToken=function (){
    const token=jwt.sign(
    {
        _id:this._id
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn:process.env.REFRESH_TOKEN_EXPIRY
    })
    return token
}

UserSchema.methods.generateTemporaryToken=function (){

    const unhashedToken=crypto.randomBytes(20).toString("hex")//generate hexa
    const hashedToken=crypto.createHash('sha256')
        .update(unhashedToken)
        .digest("hex")

    const tokenExpiry=Date.now()+(20*60*1000)//20 min

    return {hashed_token,unhashedToken,tokenExpiry}
}

export const User=mongoose.model("User",UserSchema)