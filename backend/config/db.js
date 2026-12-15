const  mongoose=require("mongoose")
const connectdb=async()=>{
    try{
      await mongoose.connect(process.env.mongo_url)
      console.log("mongodbb connected successfully")
    }catch(err){
       console.error("mongodb  connection failed",err.message)
       process.exit(1)
    }
}
module.exports=connectdb