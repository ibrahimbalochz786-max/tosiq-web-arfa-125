import express from 'express'
import { addCustomer, deleteCustomer, getAllCustomers } from './customer.controller.js'

const customerRouter = express.Router()

customerRouter.get("/customers", getAllCustomers)
customerRouter.post("/customers/add", addCustomer)
customerRouter.delete("/customers/delete/:id", deleteCustomer)
// customerRouter.post("/customers/add", addCustomer)
// customerRouter.post("/customers/add", addCustomer)

export default customerRouter