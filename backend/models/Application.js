const mongoose=require("mongoose")

const applicationSchema=new mongoose.Schema({

userId:String,
company:String,
role:String,
status:String,
date:String

})

module.exports=mongoose.model("Application",applicationSchema)