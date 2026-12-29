import Project from "../projects/project.model.js"
import User from "../users/user.model.js"
import Task from "./task.model.js"

export const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find({}).select('_id title').lean()
        const projectNames = projects.map((p) => ({
            id: p._id,
            text: p.title
        }))

        if (projectNames.length == 0) {
            return res.send({
                status: false,
                message: "No projects were found!"
            })
        }

        return res.send({
            status: true,
            projectNames
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const getAllAssignees = async (req, res) => {
    try {
        const users = await User.find({ isAdmin: false }).select('_id fullName').lean()
        const assignees = users.map((u) => ({
            id: u._id,
            text: u.fullName
        }))

        if (assignees.length == 0) {
            return res.send({
                status: false,
                message: "No assignees were found!"
            })
        }

        return res.send({
            status: true,
            assignees
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find({}).populate("project", "assignee")

        if (tasks.length == 0) {
            return res.send({
                status: false,
                message: "No tasks were found!"
            })
        }

        return res.send({
            status: true,
            tasks
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const addTask = async (req, res) => {
    const { title, project, assignee, status, priority, startDate, 
        deadLine, referenceURL, description } = req.body

    if (!title || !project || !assignee || !deadLine) {
        return res.send({
            status: false,
            message: "Fill all remaining fields!"
        })
    }

    try {
        const taskObj = { title, project, assignee, status, priority, startDate, 
        deadLine, referenceURL, description }
        
        const result = await Task.create(taskObj)

        if (!result) {
            return res.send({
                status: false,
                message: "Failed to save task!"
            })
        }

        return res.send({
            status: true,
            message: "Task added successfully!"
        })

    } catch (error) {
        return res.send({
            status: false,
            message: "Internal server error"
        })
    }
}

export const deleteTask = async (req, res) => {

}

export const editTask = async (req, res) => {

}

export const updateTask = async (req, res) => {

}