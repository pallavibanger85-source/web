import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({
profile:{type:Object, required:false},
name:{type : String, required : true, trim : true},
email:{type: String, required: true, trim: true, unique: true, lowercase : true},
password :{type : String , required: true, trim: true},
confirmPassword: {type: String, required : true, trim : true },
gender:{type:String, required : true, enum:['male','female','other']},
Verification:{
    user:{
        isVerify:{type: Boolean, default: false},
        otp:{type : Number, default: null},
        block:{type : Boolean, default : false},
        blockStatus:{type: String, default: null, enum:[]},
        isDelete:{type:Boolean, default:false}
    },
    admin:{
        otp:{type : Number, default: null},
        isVerify:{type: Boolean, default: false},
    }
}
})

export default mongoose.model('user',userSchema)