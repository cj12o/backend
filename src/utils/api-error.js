class Apierror extends Error{
    constructor(statusCode,message="Oops something went wrong",errors=[],stack=""){
        super(message)
        this.statusCode=statusCode
        this.data=null
        this.message=message
        this.success=false
        this.errors=errors
        if(stack){
            this.stack=stack
        }else{
            //if no stack trace, error class will generate automatic stack trace
            //and it will be assigned to the constructor
            Error.captureStackTrace(this,this.constructor)
        }
    }
}

export {Apierror}