const memberModel = require("../model/membermodel");

const showMember=async(req,resp)=>{
    try {
        const result = await memberModel.find();
        resp.render("dashboard",{result});
    } catch (error) {
        console.log(error);
        
    }
}

const add2 =(req,resp)=>{
    resp.render("addmember")
}

const insertMember = async(req,resp)=>{
    try {
        const {name,email,mobile,address,md}=req.body;
        await memberModel.create({name,email,mobile,address,md});
        resp.redirect("/")
    } catch (error) {
        console.log(error);
        
    }
}

const deleteMember=async(req,resp)=>{
    try {
        await memberModel.findByIdAndDelete(req.params.id);
        resp.redirect("/")
    } catch (error) {
        console.log(error);
        
    }
}
const searchMember = async(req,resp)=>{
    try {
        await memberModel.findById(req.param.id);
        resp.redirect("/")
    } catch (error) {
        console.log(error);
        
    }
}

module.exports={showMember,insertMember,add2,deleteMember,searchMember};