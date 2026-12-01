import User from "./user.model.js"
import bcrypt from "bcryptjs";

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