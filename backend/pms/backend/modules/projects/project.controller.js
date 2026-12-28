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
    try {
        const projects = await Project.find({}).populate("customer")

        if (projects.length == 0) {
            return res.send({
                status: false,
                message: "No projects were found!"
            })
        }

        return res.send({
            status: true,
            projects
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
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
    const { id } = req.params
    if (!id) {
        return res.send({
            status: false,
            message: "ID not found!"
        })
    }

    try {
        const project = await Project.findByIdAndDelete({ _id: id })
        if (project) {

            const projects = await Project.find({})
            return res.send({
                status: true,
                projects,
                message: "Project has been deleted"
            })
        } else {
            return res.send({
                status: false,
                message: "Project not found!"
            })
        }
    } catch (error) {
        console.log("Error:", error)
    }
}

export const editProject = async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.send({
            status: false,
            message: "ID not found!"
        })
    }

    try {
        const projectObj = await Project.findById({ _id: id })
        if (!projectObj) {
            return res.send({
                status: false,
                message: "Project not found!"
            })
        }

        // 2026-12-28T00:00:00.000+00:00 => 2026-12-28
        let sDate = projectObj.startDate.toISOString().split("T")[0]
        let dLine = projectObj.deadLine.toISOString().split("T")[0]
        const project = {
            title: projectObj.title,
            customer: projectObj.customer,
            status: projectObj.status,
            startDate: sDate,
            deadLine: dLine,
            notes: projectObj.notes,
        }
        return res.send({
            status: true,
            project,
            message: "Project has been fetched!"
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const updateProject = async (req, res) => {
    const { id, title, customer, status, startDate, deadLine, notes } = req.body
    console.log(req.body)
    if (!title || !customer || !deadLine) {
        return res.send({
            status: false,
            message: "Fill all remaining fields"
        })
    }

    try {
        const projectObj = { title, customer, status, startDate, deadLine, notes }
        const updated = await Project.findByIdAndUpdate({ _id: id }, projectObj, { new: true })
        if (!updated) {
            return res.send({
                status: false,
                message: "Failed to update project"
            })
        }

        return res.send({
            status: true,
            message: "Project has been updated!"
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}