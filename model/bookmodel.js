const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
    titel:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    isbn:{
        type:Number,
        required:true
    },
    py:{
        type:Number,
        required:true
    },
    q:{
        type:Number,
        required:true
    },
    ac:{
        type:Number,
        required:true
    }
})

const bookModel = mongoose.model("book",bookSchema);

module.exports=bookModel;