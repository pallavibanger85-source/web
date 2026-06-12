import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const send_otp = async (fname, lname, email, randomOtp) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: "Welcome Verify Your Account - OTP Code",
            text: "Hello world?",
            html: `
<div style="font-family:Arial;padding:30px;max-width:600px;margin:auto">

    <h2>Hello ${fname} ${lname},</h2>

    <p>
        Thank you for registering with
        <strong>My Cloth Company</strong>.
    </p>

    <p>Your verification code is:</p>

    <div style="
        font-size:32px;
        letter-spacing:8px;
        font-weight:bold;
        background:#f4f4f4;
        padding:20px;
        text-align:center;
        border-radius:8px;
        margin:20px 0;
    ">
        ${randomOtp}
    </div>

    <p>
        This OTP will expire in 5 minutes.
    </p>

    <p>
        If you did not request this email,
        please ignore it.
    </p>

    <br>

    <p>
        Regards,<br>
        My Cloth Company
    </p>

</div>
`
        });

        //         console.log(process.env.SMTP_USER)
        // console.log(process.env.SMTP_PASS)

        console.log("Message sent: %s", info.messageId);
    } catch (err) {
        console.error("Verification failed:", err);
    }
}


export const resend_otp = async (fname, lname, email, randomOtp) => {
    try {
        console.log(fname, lname, email, randomOtp)
        const info = await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: 'Verify Your Account - OTP Code',
            html: `
<div style="font-family:Arial;padding:30px;max-width:600px;margin:auto">

    <h2>Hello ${fname} ${lname},</h2>

    <p>
        Thank you for registering with
        <strong>My Cloth Company</strong>.
    </p>

    <p>Your verification code is:</p>

    <div style="
        font-size:32px;
        letter-spacing:8px;
        font-weight:bold;
        background:#f4f4f4;
        padding:20px;
        text-align:center;
        border-radius:8px;
        margin:20px 0;
    ">
        ${randomOtp}
    </div>

    <p>
        This OTP will expire in 5 minutes.
    </p>

    <p>
        If you did not request this email,
        please ignore it.
    </p>

    <br>

    <p>
        Regards,<br>
        My Cloth Company
    </p>

</div>
`
        });

        console.log('Resend OTP:', info.messageId);


    } catch (err) {
        console.error('Verification failed:', err);
    }
};