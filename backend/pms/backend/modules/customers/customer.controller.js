import Customer from "./customer.model.js"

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