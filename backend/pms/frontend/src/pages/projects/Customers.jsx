import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout'
import { Link } from 'react-router'
import axios from 'axios'
import { CUSTOMERS_API, DEL_CUSTOMER_API } from '../../utils/server_apis.js'
import { Pencil, Trash } from 'lucide-react'
import toast from 'react-hot-toast'

const Customers = () => {
    const [customers, setCustomers] = useState([])

    const getAllCustomers = async () => {
        try {
            const response = await axios.get(CUSTOMERS_API)
            if (response.data.status == true){
                setCustomers(response.data.customers)
            }
        } catch (error) {
            console.log("Error:", error)
        }
    }

    const handleDeleteCustomer = async (id) => {
        if (!confirm("Delete this customer forever?")) return;
        try {
            const response = await axios.delete(`${DEL_CUSTOMER_API}/${id}`)
            if (response.data.status == true){
                toast.success(response.data.message)
                setCustomers(response.data.customers)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log("Error:", error)
        }
    }

    useEffect(() => {
        getAllCustomers()
    }, [])
    return (
        <WebLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your all customers/client in one go</p>
            </div>

            <div className="mt-6">
                {/* customers */}
                <section className="rounded-lg border border-slate-200 bg-white">
                    <div className="flex items-center justify-between px-5 py-4">
                        <h2 className="text-sm font-semibold">Customer list</h2>
                        <Link to={'/customers/add'} className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                            Add customer
                        </Link>
                    </div>

                    <div className="w-full overflow-x-auto rounded-b-lg">
                        <table className="w-full min-w-[700px] divide-y divide-slate-200 text-left">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        ID
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Contact
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Address
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        &nbsp;
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 bg-white">
                                { customers.length > 0 ? customers.map((c, i) => {
                                    return (
                                        <tr key={i} className="transition-colors hover:bg-slate-50">
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">
                                                {i+1}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
                                                {c.fullName}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                                {c.email}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                                {c.contact}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                <p className='w-28 truncate'>
                                                    {c.address}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                <div className='flex gap-3'>
                                                    <Link to={`/customers/edit/${c._id}`}>
                                                        <Pencil size={16} />
                                                    </Link>
                                                    <button onClick={() => handleDeleteCustomer(c._id)}>
                                                        <Trash size={16}/>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : 
                                <tr className="transition-colors hover:bg-slate-50">
                                    <td colSpan={6} className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">
                                        No records were found!
                                    </td>
                                </tr>
                                }
                            </tbody>
                        </table>
                    </div>

                </section>
            </div>
        </WebLayout>
    )
}

export default Customers