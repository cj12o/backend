import mongoose from "mongoose";

const conn=async ()=>{
    try{
        await mongoose.connect(process.env.MONOGODB_URI)
        console.log("✅Mongo Db Connection successfull")
    }catch(e){
        console.error(`❌Connection not successfull ,ERROR:${e}`)
        console.exit(1);
    }
}

export default conn