import express from 'express'
import { 
    getAllCustomerNames, 
    getAllProjects, 
    addProject, 
    deleteProject, 
    editProject, 
    updateProject } from './project.controller.js'

const projectRouter = express.Router()

projectRouter.get("/projects/customer-names", getAllCustomerNames)
projectRouter.get("/projects", getAllProjects)
projectRouter.post("/projects/add", addProject)
projectRouter.delete("/projects/delete/:id", deleteProject)
projectRouter.get("/projects/edit/:id", editProject)
projectRouter.put("/projects/update", updateProject)

export default projectRouter