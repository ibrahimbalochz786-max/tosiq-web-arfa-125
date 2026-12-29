import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout.jsx'
import { Link, useNavigate, useParams } from 'react-router'
import { ActionButton, InputField, SelectField } from '../../components/CompLibrary.jsx'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { CUSTOMER_NAMES_API, EDIT_PROJECT_API, UPDATE_PROJECT_API } from '../../utils/server_apis.js'
import { statuses } from '../../utils/common.js'

const EditProject = () => {
    const [loading, setLoading] = useState(false)
    const [ customerNames, setCustomerNames ] = useState([])
    const { register, handleSubmit, reset } = useForm()
    const navigate = useNavigate()
    const { id } = useParams()

    const getCustomerNames = async () => {
        try {
            const response = await axios.get(CUSTOMER_NAMES_API)
            if (response.data.status == true) {
                setCustomerNames(response.data.customerNames)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }

    const editProject = async () => {
        try {
            const response = await axios.get(`${EDIT_PROJECT_API}/${id}`)
            console.log(response.data)
            if (response.data.status == true) {
                reset(response.data.project)
            } else {
                toast.error(response.data.message)
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Internal server error")
        }
    }

    const handleUpdateProject = async (data) => {
        try {
            setLoading(true)
            const newData = { id, title: data.title, customer: data.customer, 
                status: data.status, startDate: data.startDate, deadLine: data.deadLine, 
                notes: data.notes}
            const response = await axios.put(UPDATE_PROJECT_API, newData)
            if (response.data.status == true) {
                toast.success(response.data.message)
                navigate('/projects', { replace: true })
            } else {
                toast.error(response.data.message)
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Internal server error")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (id) {
            editProject()
        }
    }, [id])

    useEffect(() => {
        getCustomerNames()
    }, [])

    return (
        <WebLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">Edit project</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your all project in one go</p>
            </div>

            <div className="mt-6">
                {/* EditProject */}
                <section className="rounded-lg border border-slate-200 bg-white">
                    <div className="border-b border-b-gray-200 flex items-center justify-between px-5 py-4">
                        <h2 className="text-sm font-semibold">Edit project [#{id}]</h2>
                        <Link to={'/projects'} className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                            View all
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit(handleUpdateProject)} className='mx-5 my-3'>
                        <div className='grid grid-cols-12 gap-3'>
                            <div className="col-span-6">
                                <label htmlFor="">Title</label>
                                <InputField
                                    {...register("title")}
                                    hint={"e.g: LMS"}
                                />
                            </div>
                            <div className="col-span-6">
                                <label htmlFor="">Customer / Client</label>
                                <SelectField
                                    {...register("customer")}
                                    options={customerNames}
                                    hint="Select customer"
                                />
                            </div>
                            <div className="col-span-4">
                                <label htmlFor="">Status</label>
                                <SelectField
                                    {...register("status")}
                                    options={statuses}
                                />
                            </div>
                            <div className="col-span-4">
                                <label htmlFor="">Start Date</label>
                                <InputField
                                    {...register("startDate")}
                                    type='date'
                                    hint={"e.g: Lahore, Pakistan"}
                                />
                            </div>
                            <div className="col-span-4">
                                <label htmlFor="">Deadline</label>
                                <InputField
                                    {...register("deadLine")}
                                    type='date'
                                    hint={"e.g: Lahore, Pakistan"}
                                />
                            </div>
                            <div className="col-span-12">
                                <label htmlFor="">Notes</label>
                                <InputField
                                    {...register("notes")}
                                    hint={"e.g: Description for our project"}
                                />
                            </div>
                            <div className="col-span-12">
                                <ActionButton
                                    state={loading}
                                    text={"Update project"}
                                />
                            </div>
                        </div>
                    </form>

                </section>
            </div>
        </WebLayout>
    )
}

export default EditProject