import mongoose from "mongoose";

interface IUser{
    _id: mongoose.Types.ObjectId,
    name: string,
    email: string,
    password: string,
    mobile:string,
    role: "user" | "deiveryBoy" |"admin"
}

const userSchema = new mongoose.Schema< IUser > ({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,

    },
    mobile:{
        type:String,
        required:false,
        unique:true,
    },
    role:{
        type:String,
        enum:["user", "deiveryBoy" ,"admin"],
        default:"user"
    }

},{timestamps:true})

const User= mongoose.models.User || mongoose.model("user", userSchema)

export default User