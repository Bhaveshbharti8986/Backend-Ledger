const dotenv=require("dotenv");
dotenv.config();
if(!process.env.PORT){
    console.log("PORT is not defined in env file");
    process.exit(1);
}
if(!process.env.MONGO_URI){
    console.log("MONGO_URI is not defined in env file");
    process.exit(1);
}
if(!process.env.JWT_SECRET){
    console.log("JWT_SECRET is not defined in env file");
    process.exit(1);
}
if(!process.env.RESEND_API_KEY){
    console.log("RESEND_API_KEY is not defined in env file");
    process.exit(1);
}
const config={
    PORT:process.env.PORT,
    MONGO_URI:process.env.MONGO_URI,
    JWT_SECRET:process.env.JWT_SECRET,
    RESEND_API_KEY:process.env.RESEND_API_KEY
}


module.exports=config