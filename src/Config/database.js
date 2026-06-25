 const mongoose=require('mongoose');
  const config=require("./config")
 async function ConnectDB(){
    try{
        await mongoose.connect(config.MONGO_URI);
        console.log("Database connected sucessfully");
    }
    catch (error) {
        console.error('MongoDB connection error:', error.message);
    process.exit(1);
    }
 }

 module.exports=ConnectDB
