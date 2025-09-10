import crypto from "crypto";

let unhashed_Token=crypto.randomBytes(20).toString("hex")//generate hexa
console.log(unhashed_Token)