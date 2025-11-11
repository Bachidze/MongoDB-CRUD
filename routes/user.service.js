const { isValidObjectId } = require("mongoose")
const userModel = require("../models/user.model")

const findAllUser = async (req,res) => {
    const {id} = req.params
    if(!isValidObjectId(id)){
        return res.status(404).json({message:"not found (invalid id)",data:null})
    }
    const findById  = await userModel.findById(id)
    res.json({message:"Successfully",data:findById})
}


const createUser = async (req,res) => {
    const {name,age,email} = req.body
    if(!name || typeof name !== "string"  || !age || !email){
         return res.status(400).json({message:"name must be a string,age and email is require field",data:null})
    }

    const exsistingEmail = await userModel.findOne({email:email}) 
    if(exsistingEmail){
        return res.status(400).json({message:"email already exsists",data:null})
    }
    const createUser = await userModel.create({name,age,email})
    res.json({message:"created Successfully",data:createUser})
}


const deleteUser = async(req,res) => {
    const {id} = req.params
    if(!isValidObjectId(id)){
        return res.status(404).json({message:"not Found (invalid id)",data:null})
    }

    const deleteUser = await userModel.findByIdAndDelete(id)

    res.json({message:"deleted successfully",data:deleteUser})
}



const updateUser = async (req,res) => {
    const {id} = req.params
    const {name,age,email} = req.body
    if(!isValidObjectId(id)){
        return res.status(404).json({message:"not found",data:null})
    }
    const findUserAndUpdate = await userModel.findByIdAndUpdate(id,{name,age,email},{new:true})
    res.json({message:"updated successfully",data:findUserAndUpdate})
}

module.exports = {findAllUser,createUser,deleteUser,updateUser}