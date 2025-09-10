const asyncHandler=(requestHandler)=>{
    return (req,resp,next)=>{
        Promise
        .resolve(requestHandler(req,resp,next))
        .catch((e)=>next(e))
    }
}

export {asyncHandler}

// asyncHandler is a wrapper fun that 
// 1)makes sure error is passed to express next middleware 
// 2)and avoid try catch


