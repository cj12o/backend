import { User } from "../models/user.models";


const getData=async ()=>{
    const allUsers=await User.find()
    console.log(allUsers)
}