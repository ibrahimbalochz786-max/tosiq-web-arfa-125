import User from "./user.model.js"
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { generateCode, sendEmail } from "../../utils/common.js";
dotenv.config()

export const register = async (req, res) => {
    const { fullName, email, password } = req.body
    
    if (!fullName || !email || !password) {
        return res.send({
            status: false,
            message: "Input field cannot be empty"
        })
    }

    try {
        const user = await User.findOne({ email: email })
        if (user) {
            return res.send({
                status: false,
                message: "User already exist with this email"
            })
        }

        // password123 => (hash) => $ecwwdwer23.d2d232d82hd2d2.d3d23qd
        const salt = await bcrypt.genSaltSync(10);
        const encPass = await bcrypt.hash(password, salt);

        const newUser = {
            fullName: fullName,
            email: email,
            password: encPass            
        }

        const result = await User.create(newUser)
        if (result) {
            return res.send({
                status: true,
                message: "Account has been created"
            })
        } else {
            return res.send({
                status: false,
                message: "Failed to create an account"
            })
        }

        
    } catch (error) {
        console.log(error)
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body
    
    if (!email || !password) {
        return res.send({
            status: false,
            message: "Input field cannot be empty"
        })
    }

    try {
        const user = await User.findOne({ email: email })
        if (!user) {
            return res.send({
                status: false,
                message: "User not found!"
            })
        }

        const isMatched = await bcrypt.compare(password, user.password);

        if (isMatched) {
            const userObj = {
                id: user._id, fullName: user.fullName, 
                email: user.email, admin: user.isAdmin
            }
            const token = jwt.sign(
                userObj,
                process.env.SECRET_KEY, 
                {expiresIn: "7d"}
            )

            return res.send({
                status: true,
                user: userObj,
                token,
                message: "Loggedin successfully"
            })
        } else {
            return res.send({
                status: false,
                message: "Password is incorrect"
            })
        }
    } catch (error) {
        console.log(error)
    }
}

export const forgotPassword = async (req, res) => {
    const { email } = req.body
    if (!email) {
        return res.send({
            status: false,
            message: "Email is not provided!"
        })
    }

    try {
        const user = await User.findOne({email: email})
        if (!user) {
            return res.send({
                status: false,
                message: "Email not found!"
            })
        }
        // otp code generated
        const otp = generateCode()
        const subject = "PMS - RESET PASSWORD OTP 🔐"
        const content = `
        Hello <strong> ${user.fullName} </strong>, <br />
        <p>
        This is your one time passcode (OTP):
        <h1> ${otp} </h1>
        <small> <strong> Note: Don't share this otp to anyone </strong> </small>
        </p>
        `

        const ok = await sendEmail(user.email, subject, content)

        if (ok) {
            user.otp = otp
            user.isOtpVerified = false
            user.save()
            return res.send({
                status: true,
                message: "OTP code has been sent to your email"
            })
        } else {
            return res.send({
                status: false,
                message: "Failed to send otp, try again!"
            })
        }

    } catch (error) {
        console.log("Error:", error)
    }
}

export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body
    if (!otp || !newPassword) {
        return res.send({
            status: false,
            message: "Fields can't be empty!"
        })
    }

    try {
        const user = await User.findOne({email: email})
        if (!user) {
            return res.send({
                status: false,
                message: "User not found!"
            })
        }
        // otp matching
        const isOtpMatched = (otp == user.otp) ? true : false

        if (isOtpMatched) {
            
            // otp reset
            user.otp = null
            user.isOtpVerified = true
            // encrypted our new password
            const salt = await bcrypt.genSaltSync(10);
            const encPass = await bcrypt.hash(newPassword, salt);
            user.password = encPass

            user.save()
            return res.send({
                status: true,
                message: "Password has been changed!"
            })
        } else {
            return res.send({
                status: false,
                message: "Otp is incorrect!"
            })
        }

    } catch (error) {
        console.log("Error:", error)
    }
}