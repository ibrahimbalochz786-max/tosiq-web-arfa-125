import React, { useState } from 'react'
import WebLayout from '../../layouts/WebLayout'
import { Link, useNavigate } from 'react-router'
import { ActionButton, InputField } from '../../components/CompLibrary'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { ADD_CUSTOMER_API } from '../../utils/server_apis.js'

const AddCustomer = () => {
    const [ loading, setLoading ] = useState(false)
    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()

    const handleAddCustomer = async (data) => {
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

    return (
        <WebLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">Add Customer</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your all customers/client in one go</p>
            </div>

            <div className="mt-6">
                {/* AddCustomer */}
                <section className="rounded-lg border border-slate-200 bg-white">
                    <div className="border-b border-b-gray-200 flex items-center justify-between px-5 py-4">
                        <h2 className="text-sm font-semibold">Insert new customer</h2>
                        <Link to={'/customers'} className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                            View all
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit(handleAddCustomer)} className='mx-5 my-3'>
                        <div className='grid grid-cols-12 gap-3'>
                            <div className="col-span-6">
                                <label htmlFor="">Full name</label>
                                <InputField
                                { ...register("fullName") }
                                hint={"e.g: John"}
                                />
                            </div>
                            <div className="col-span-6">
                                <label htmlFor="">Email</label>
                                <InputField
                                { ...register("email") }
                                type='email'
                                hint={"e.g: john@example.com"}
                                />
                            </div>
                            <div className="col-span-6">
                                <label htmlFor="">Contact no</label>
                                <InputField
                                { ...register("contact") }
                                hint={"e.g: 1234567890"}
                                />
                            </div>
                            <div className="col-span-6">
                                <label htmlFor="">Address</label>
                                <InputField
                                { ...register("address") }
                                hint={"e.g: Lahore, Pakistan"}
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

export default AddCustomer