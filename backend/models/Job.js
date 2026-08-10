const mongoose = require("mongoose");


const jobSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    companyName:{
        type:String,
        required:true
    },

    location:{
        type:String,
        required:true
    },

    jobType:{
        type:String,
        required:true
    },

    salary:{
        type:String
    },

    experience:{
        type:Number,
        required:true
    },

    skills:[
        {
            type:String
        }
    ],

    description:{
        type:String,
        required:true
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }


},
{
    timestamps:true
});


module.exports = mongoose.model("Job",jobSchema);