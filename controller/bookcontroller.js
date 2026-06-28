const bookModel = require("../model/bookmodel")

const showBook =async(req,resp)=>{
    try {
        const result =await bookModel.find();
        resp.render("dashboard",{result})
    } catch (error) {
        console.log(error);
        
    }
}

const insertBook = async(req,resp)=>{
    try {
        const {title,author,category,isbn,py,q,ac}=req.body;
        await bookModel.create({title,author,category,isbn,py,q,ac});
        resp.redirect("/");
    } catch (error) {
        console.log(error);
        
    }
}

const add1 =(req,resp)=>{
    resp.render("addbook");
}

const deleteBook =async(req,resp)=>{
    try {
        await bookModel.findByIdAndDelete(req.params.id);
        resp.redirect("/")
    } catch (error) {
        console.log(error);
        
    }
}

const searchBook =async(req,resp)=>{
    try {
        await bookModel.findById(req.params.id);
        resp.redirect("/")
    } catch (error) {
        console.log(error);
        
    }
}

module.exports={showBook,insertBook,add1,deleteBook,searchBook};