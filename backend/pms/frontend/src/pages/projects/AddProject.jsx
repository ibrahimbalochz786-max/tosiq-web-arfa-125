import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout.jsx'
import { Link, useNavigate } from 'react-router'
import { ActionButton, InputField, SelectField } from '../../components/CompLibrary.jsx'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { ADD_CUSTOMER_API, CUSTOMER_NAMES_API } from '../../utils/server_apis.js'
import { statuses } from '../../utils/common.js'

const AddProject = () => {
    const [ loading, setLoading ] = useState(false)
    const [ customerNames, setCustomerNames ] = useState([])
    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()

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

    const handleAddProject = async (data) => {
        try {
            setLoading(true)
            const response = await axios.post(ADD_CUSTOMER_API, data)
            if (response.data.status == true) {
                toast.success(response.data.message)
                navigate("/customers", {replace: true})
            } else {
                toast.error(response.data.message)                
            }
            
        } catch (error) {
            toast.error("Internal server error")
            console.log("Error", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getCustomerNames()
    }, [])

    return (
        <WebLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">Add Project</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your all projects in one go</p>
            </div>

            <div className="mt-6">
                {/* AddProject */}
                <section className="rounded-lg border border-slate-200 bg-white">
                    <div className="border-b border-b-gray-200 flex items-center justify-between px-5 py-4">
                        <h2 className="text-sm font-semibold">Create new project</h2>
                        <Link to={'/customers'} className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                            View all
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit(handleAddProject)} className='mx-5 my-3'>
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
                                options={customerNames}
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
                                { ...register("address") }
                                type='date'
                                hint={"e.g: Lahore, Pakistan"}
                                />
                            </div>
                            <div className="col-span-4">
                                <label htmlFor="">Deadline</label>
                                <InputField
                                { ...register("address") }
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
                                text={"Add customer"}
                                />
                            </div>
                        </div>
                    </form>

                </section>
            </div>
        </WebLayout>
    )
}

export default AddProject