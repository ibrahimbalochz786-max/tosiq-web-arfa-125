import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRouter from './modules/users/user.routes.js'
import customerRouter from './modules/customers/customer.routes.js'
import projectRouter from './modules/projects/project.routes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT
const PREFIX = "/api/v1"
app.use(cors())
app.use(express.json())

app.use(PREFIX, userRouter)
app.use(PREFIX, customerRouter)
app.use(PREFIX, projectRouter)

app.get('/check-health', (req, res) => {
    return res.send({
        status: true,
        message: "Server is running"
    })
})

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is started at http://localhost:${PORT}`)
    })
})

