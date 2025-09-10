import { Apiresponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async_handler.js";

//----------------------------------WAY 1 
// const healthcheck=(req,resp)=>{
//     try{
//         resp
//             .status(200)
//             .json(new Apiresponse(200,{message:"Server running successfully"}))
//     }catch(e){
        
//     }
// }
const healthcheck=asyncHandler(async (req,resp)=>{
    resp.
        status(200)
        .json(new Apiresponse(200,{message:"Server running Succesfully"}))
})

export {healthcheck}