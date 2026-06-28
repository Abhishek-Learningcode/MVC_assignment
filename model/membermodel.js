const mongoose = require('mongoose');

const memberSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    mobile:{
        type:Number,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    md:{
        type:Number,
        required:true
    }
})

const memberModel = mongoose.model("member",memberSchema);

module.exports=memberModel;