import { user_model } from '../model/model.js'
import { errorhandling } from '../error/error.js'
import crypto from 'crypto'
import { send_otp, resend_otp } from '../mail/mail.js'
import {UploadProfileImg} from '../img/img.js'
export const create_user = async (req, res) => {
    try {

        const data = req.body
        const file = req.file
// console.log(file)
        const { fname, lname, gender, mobile, email, password } = data
        let expiryTime = Date.now() + 1000 * 60 * 5

        let date = new Date()
        let randomOtp = crypto.randomInt(1000, 9999)

        if (!email) return res.status(400).send({ status: false, msg: "Email is Required..." })
        const normalizedEmail = email.replace(/\+(\d+)(?=@)/, '').replace(/\.(?=[^@]*@)/g, '');
        // const normalizedEmail = email.toLowerCase().trim()

        const existingUser = await user_model.findOne({ $or: [{ email: normalizedEmail }, { mobile: mobile }] })

        if (existingUser) {
            if (existingUser.verification.user.isVerify) {
                return res.status(400).send({ status: false, msg: 'User Already Exists Pls LogIn' })
            }
            await user_model.findOneAndUpdate({ email: normalizedEmail },
                { $set: { 'verification.user.otp': randomOtp, 'verification.user.otpExpiryTime': expiryTime } }
            )
            resend_otp(fname, lname, email, randomOtp)

            return res.status(200).send({
                status: true, msg: 'Resend Otp Send Pls Verify Yourt Account...',
                data: { id: existingUser._id, fname: existingUser.fname, lname: existingUser.lname, email: existingUser.email }
            })
        }

        const uploadData = {
            fname, lname, gender, mobile, email: normalizedEmail, password, role: 'user',
            verification: { user: { otp: randomOtp, otpExpiryTime: expiryTime } }
        }

        if (file) {
            const imgUrl = await UploadProfileImg(file.path)
            uploadData.userImg = imgUrl
        }

        await send_otp(fname, lname, email, randomOtp)
        const db = await user_model.create(uploadData)

        res.send({ status: true, msg: 'create user successfully', data: { id: db._id, fname, lname, email } })
        res.send(db)
    }
    catch (err) { errorhandling(err, res) }
}