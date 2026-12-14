import React from 'react'
import WebLayout from '../../layouts/WebLayout'
import { Link } from 'react-router'

const Customers = () => {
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
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 bg-white">
                                <tr className="transition-colors hover:bg-slate-50">
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">
                                        1
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
                                        John Doe
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                        john@example.com
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                        +1 234 567 890
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600">
                                        New York, USA
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </section>
            </div>
        </WebLayout>
    )
}

export default Customers