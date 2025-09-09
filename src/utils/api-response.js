//mode js has error class so we can override it 
//but we have to craft response class ourselves

class Apiresponse{
    constructor(statusCode,data,message="Success"){
        this.statusCode=statusCode
        this.data=data
        this.message=message
        this.isSuccess=statusCode<400
    }
}


export {Apiresponse};