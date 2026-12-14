import express from 'express'
import { addCustomer } from './customer.controller.js'

const customerRouter = express.Router()

customerRouter.post("/customers/add", addCustomer)

export default customerRouter