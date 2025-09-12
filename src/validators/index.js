import { body } from "express-validator";

const userRegisterValidator=()=>{
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")//for error
            .isEmail()
            .withMessage("Invalid email")
        ,body("username")
            .trim()
            .notEmpty()
            .withMessage("Username is required")
            .isLowercase()
            .withMessage("Username must be in lowercase")
            .isByteLength({min:3})
            .withMessage("Username must be atleast 3 characters long")
        ,body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required")
            .isByteLength({min:5})
            .withMessage("Password must be atleast 5 characters long")
        ,body("fullname")
            .optional()
            .trim()
    ]
}





export {userRegisterValidator}





