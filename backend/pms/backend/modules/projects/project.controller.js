import Project from "./project.model.js"
import Customer from "../customers/customer.model.js"

export const getAllCustomerNames = async (req, res) => {
    try {
        const customers = await Customer.find({}).select('_id fullName').lean()
        const customerNames = customers.map((c) => ({
            id: c._id,
            text: c.fullName
        }))

        if (customerNames.length == 0) {
            return res.send({
                status: false,
                message: "No customers were found!"
            })
        }

        return res.send({
            status: true,
            customerNames
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const getAllProjects = async (req, res) => {
    
}

export const addProject = async (req, res) => {
    const { title, customer, status, startDate, deadLine, notes } = req.body

    if (!title || !customer || !startDate) {
        return res.send({
            status: false,
            message: "Fill all remaining fields!"
        })
    }

    try {
        const projectObj = { title, customer, status, startDate, deadLine, notes }
        const result = await Project.create(projectObj)

        if (!result) {
            return res.send({
                status: false,
                message: "Failed to save project!"
            })
        }

        return res.send({
            status: true,
            message: "Project added successfully!"
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const deleteProject = async (req, res) => {
    
}

export const editProject = async (req, res) => {
    
}

export const updateProject = async (req, res) => {

}