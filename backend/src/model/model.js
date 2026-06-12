import mongoose , { Types } from 'mongoose'
import {ValidName,ValidEmail,ValidPassword,ValidGender,ValidMobile,ValidPincode} from '../validation/validation.js'
const userSchema = new mongoose.Schema({
    userImg: { type: Object },
    avatar: { type: Object, default: 'https:/' },
    fname: { type: String, required: [true, 'Name is Required...'], trim: true, validate: [ValidName, 'Name is not Valid...'] },
    lname: { type: String, required: [true, 'Last name is Required...'], validate: [ValidName, 'Invalid Last Name...'], trim: true },
    gender: { type: String, required: true, enum: ['male', 'female', 'other'], trim: true, validate : [ValidGender, 'gender is invalid..'] },
    mobile: { type: Number, required: [true, 'Mobile No. is Requires'], validate: [ValidMobile, 'Invalid Mobile No...'], unique: true },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true, validate: [ValidEmail, 'email is not valid..'] },
    password: { type: String, required: true, trim: true, validate :[ValidPassword, 'password is invalid...'] },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    addressList: [
        {
            pincode: { type: Number, default: null, validate : [ValidPincode, 'pincode is invalid..'] },
            city: { type: String, default: null },
            State: { type: String, enum: ['kaithal'], default: 'kaithal' },
            landmark: { type: String, default: null },
        },
    ],
    isAddress: { type: Boolean, default: false },
    verification: {
        user: {
            logInInfo: [{ info: Object, default: {} }],
            otp: { type: Number, default: null },
            otpExpiryTime: { type: Number, default: null },
            isDelete: { type: Boolean, default: false },
            isVerify: { type: Boolean, default: false },
            otpAtm: { type: Number, default: 3 },
            otpBloackTime: { type: Number, default: null },
            otpblockStatus: { type: String, enum: ['1m', '5m', '10m', '1h', '24h', '1w', '1m', '1y', '10y'] },
            blockAcc: { type: Boolean, default: false },
            blockReason: { type: String, default: null },

        },
        admin: {
            logInInfo: [{ info: Object, default: {} }],

        }
    }
},
    { timestamps: true }
)

export const user_model = mongoose.model('user', userSchema)