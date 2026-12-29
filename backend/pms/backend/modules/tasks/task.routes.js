import express from 'express'
import { 
    getAllProjects, 
    getAllAssignees,
    getAllTasks, 
    addTask, 
    deleteTask, 
    editTask, 
    updateTask } from './task.controller.js'

const taskRouter = express.Router()

taskRouter.get("/tasks/project-names", getAllProjects)
taskRouter.get("/tasks/assignees", getAllAssignees)
taskRouter.get("/tasks", getAllTasks)
taskRouter.post("/tasks/add", addTask)
taskRouter.delete("/tasks/delete/:id", deleteTask)
taskRouter.get("/tasks/edit/:id", editTask)
taskRouter.put("/tasks/update", updateTask)

export default taskRouter