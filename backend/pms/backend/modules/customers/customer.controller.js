import Customer from "./customer.model.js"

export const getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({})
        return res.send({
            status: true,
            customers
        })
    } catch (error) {
        console.log("Error:", error)
    }
}

export const addCustomer = async (req, res) => {
    const { fullName, email, contact, address } = req.body
    if (!fullName || !email || !contact) {
        return res.send({
            status: false,
            message: "Fill all remaining fields"
        })
    }

    try {
        const customer = await Customer.findOne({email})
        if (customer) {
            return res.send({
                status: false,
                message: "This email is already registered"
            })
        }

        const customerObj = { fullName, email, contact, address }
        const ok = await Customer.create(customerObj)

        if (ok) {
            return res.send({
                status: true,
                message: "Customer has been added"
            })
        } else {
            return res.send({
                status: false,
                message: "Failed to insert customer"
            })
        }

    } catch (error) {
        console.error("Error:", error)
    }
}

export const deleteCustomer = async (req, res) => {
    const { id } = req.params
    if(!id) {
        return res.send({
            status: false,
            message: "ID not found!"
        })
    }

    try {
        const customer = await Customer.findByIdAndDelete({ _id: id })
        if (customer) {
            
            const customers = await Customer.find({})
            return res.send({
                status: true,
                customers,
                message: "Customer has been deleted"
            })
        } else {
            return res.send({
                status: false,
                message: "Customer not found!"
            })
        }
    } catch (error) {
        console.log("Error:", error)
    }
}

export const editCustomer = async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.send({
            status: false,
            message: "ID not found!"
        })
    }

    try {
        const customer = await Customer.findById({_id: id})
        if (!customer) {
            return res.send({
                status: false,
                message: "Customer not found!"
            })
        }

        return res.send({
            status: true,
            customer,
            message: "Customer has been fetched!"
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const updateCustomer = async (req, res) => {
    const {_id, fullName, email, contact, address} = req.body
    if (!fullName || !email) {
        return res.send({
            status: false,
            message: "Name and email is required"
        })
    }

    try {
        const customerObj = { fullName, email, contact, address }
        const updated = await Customer.findByIdAndUpdate({_id}, customerObj, { new: true })
        if (!updated) {
            return res.send({
                status: false,
                message: "Failed to update customer"
            })
        }

        return res.send({
            status: true,
            message: "Customer has been updated!"
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}