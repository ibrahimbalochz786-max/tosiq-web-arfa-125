import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout.jsx'
import { Link, useNavigate } from 'react-router'
import { ActionButton, InputField, SelectField } from '../../components/CompLibrary.jsx'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { ADD_TASK_API, PROJECT_NAMES_API, ASSIGNEES_API } from '../../utils/server_apis.js'
import { statuses } from '../../utils/common.js'

const AddTask = () => {
    const [ loading, setLoading ] = useState(false)
    const [ projectNames, setProjectNames ] = useState([])
    const [ assignees, setAssignees ] = useState([])
    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()

    const getProjectNames = async () => {
        try {
            const response = await axios.get(PROJECT_NAMES_API)
            if (response.data.status == true) {
                setProjectNames(response.data.projectNames)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }

    const getAssignees = async () => {
        try {
            const response = await axios.get(ASSIGNEES_API)
            if (response.data.status == true) {
                setAssignees(response.data.projectNames)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }

    const handleAddTask = async (data) => {
        try {
            setLoading(true)
            const response = await axios.post(ADD_TASK_API, data)
            if (response.data.status == true) {
                toast.success(response.data.message)
                navigate("/tasks", {replace: true})
            } else {
                toast.error(response.data.message)                
            }
            
        } catch (error) {
            toast.error(error.response?.data?.message || "Internal server error")
            console.log("Error", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getProjectNames()
        getAssignees()
    }, [])

    return (
        <WebLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">Add Task</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your all tasks in one go</p>
            </div>

            <div className="mt-6">
                {/* AddTask */}
                <section className="rounded-lg border border-slate-200 bg-white">
                    <div className="border-b border-b-gray-200 flex items-center justify-between px-5 py-4">
                        <h2 className="text-sm font-semibold">Create new project</h2>
                        <Link to={'/tasks'} className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                            View all
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit(handleAddTask)} className='mx-5 my-3'>
                        <div className='grid grid-cols-12 gap-3'>
                            <div className="col-span-6">
                                <label htmlFor="">Title</label>
                                <InputField
                                { ...register("title") }
                                hint={"e.g: LMS"}
                                />
                            </div>
                            <div className="col-span-6">
                                <label htmlFor="">Customer / Client</label>
                                <SelectField
                                { ...register("customer") }
                                options={projectNames}
                                hint="Select customer"
                                />
                            </div>
                            <div className="col-span-4">
                                <label htmlFor="">Status</label>
                                <SelectField
                                { ...register("status") }
                                options={statuses}
                                />
                            </div>
                            <div className="col-span-4">
                                <label htmlFor="">Start Date</label>
                                <InputField
                                { ...register("startDate") }
                                type='date'
                                hint={"e.g: Lahore, Pakistan"}
                                />
                            </div>
                            <div className="col-span-4">
                                <label htmlFor="">Deadline</label>
                                <InputField
                                { ...register("deadLine") }
                                type='date'
                                hint={"e.g: Lahore, Pakistan"}
                                />
                            </div>
                            <div className="col-span-12">
                                <label htmlFor="">Notes</label>
                                <InputField
                                { ...register("notes") }
                                hint={"e.g: Description for our project"}
                                />
                            </div>
                            <div className="col-span-12">
                                <ActionButton
                                state={loading}
                                text={"Add project"}
                                />
                            </div>
                        </div>
                    </form>

                </section>
            </div>
        </WebLayout>
    )
}

export default AddTask