import express from 'express'
import { addCustomer, deleteCustomer, editCustomer, getAllCustomers, updateCustomer } from './customer.controller.js'

const customerRouter = express.Router()

customerRouter.get("/customers", getAllCustomers)
customerRouter.post("/customers/add", addCustomer)
customerRouter.delete("/customers/delete/:id", deleteCustomer)
customerRouter.get("/customers/edit/:id", editCustomer)
customerRouter.put("/customers/update", updateCustomer)

export default customerRouter