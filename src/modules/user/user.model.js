import mongoose,{Schema} from "mongoose";
import { email, lowercase, minLength, trim } from "zod";

const UserSchema = new Schema({
    name:{
        type:String,
        trim:true
    },
    email:{
        type:String,
        require:true,
        trim:true,
        lowercase:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minLength:6
    }
})

export const User = mongoose.model('User', UserSchema)