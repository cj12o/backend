// arrowGreet → uses lexical this (from where it was defined: in obj literal, 
// but that doesn’t bind this to obj, so this here is actually the 
// surrounding scope — usually undefined in strict mode). That’s why arrowGreet won’t
// work the way you expect.

// normalGreet → uses dynamic this (depends on how the function is called). When you do obj.normalGreet(), it works. But if you pass it around (like to wrapper), it loses context unless you bind it.


//let name="cr7"

const obj = {
  name: "messi",
  arrowGreet: () => {
    try{
        console.log(`hi ${name}`); // this is undefined here
    }
    catch(e){
        console.error("arrow function uses lexical this so it tries to find name in global obj means outside current obj,TRY by uncommenting ln 9")
    }
    
  },
  normalGreet: function () {
    console.log(`hi ${this.name}`); // works if called as obj.normalGreet()
  }
}



obj.normalGreet()

obj.arrowGreet()