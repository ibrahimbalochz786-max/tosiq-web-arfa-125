import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout.jsx'
import { Link, useNavigate, useParams } from 'react-router'
import { ActionButton, InputField } from '../../components/CompLibrary.jsx'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { EDIT_CUSTOMER_API, UPDATE_CUSTOMER_API } from '../../utils/server_apis.js'

const EditCustomer = () => {
    const [ loading, setLoading ] = useState(false)
    const { register, handleSubmit, reset } = useForm()
    const navigate = useNavigate()
    const { id } = useParams()

    const editCustomer = async () => {
        try {
            setLoading(true)
            const response = await axios.get(`${EDIT_CUSTOMER_API}/${id}`)
            if (response.data.status == true) {
                reset(response.data.customer)
            } else {
                toast.error(response.data.message)                
            }
            
        } catch (error) {
            toast.error(error.response?.data?.message || "Internal server error")
        } finally {
            setLoading(false)
        }
    }

    const handleUpdateCustomer = async (data) => {
        try {
            setLoading(true)
            const response = await axios.put(UPDATE_CUSTOMER_API, data)
            if (response.data.status == true) {
                toast.success(response.data.message)
                navigate('/customers', { replace: true })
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
            editCustomer()
        }
    }, [id])

    return (
        <WebLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">Edit Customer</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your all customers/client in one go</p>
            </div>

            <div className="mt-6">
                {/* EditCustomer */}
                <section className="rounded-lg border border-slate-200 bg-white">
                    <div className="border-b border-b-gray-200 flex items-center justify-between px-5 py-4">
                        <h2 className="text-sm font-semibold">Edit customer</h2>
                        <Link to={'/customers'} className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                            View all
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit(handleUpdateCustomer)} className='mx-5 my-3'>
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
                                text={"Update customer"}
                                />
                            </div>
                        </div>
                    </form>

                </section>
            </div>
        </WebLayout>
    )
}

export default EditCustomer