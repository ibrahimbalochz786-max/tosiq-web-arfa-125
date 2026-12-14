import React, { useEffect, useMemo, useState } from 'react'
import AuthLayout from '../../layouts/AuthLayout'
import { ActionButton, Divider, InputField } from '../../components/CompLibrary'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { LOGIN_API } from '../../utils/server_apis.js'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../store/useAuth.js'

const Login = () => {
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()
    const login = useAuth(state => state.login)

    const handleLoginUser = async (data) => {
        try {
            setLoading(true)
            const response = await axios.post(LOGIN_API, data)
            if (response.data.status == true) {
                console.log(response.data)
                login(response.data.user, response.data.token)
                toast.success(response.data.message)
                navigate("/dashboard", { replace: true })
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error("Internal server error!")
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    // const filteredData = useMemo(() => {
    //     return array.filter()
    // })

    return (
        <AuthLayout>
        <div>
            <div>
                <h1 className='font-bold text-xl'>Login</h1>
                <p className='text-[12px] text-gray-500'>Fill details in boxes to verify</p>
            </div>
            <div>
                <form onSubmit={handleSubmit(handleLoginUser)}>
                    <div>
                        <label htmlFor="">Email</label>
                        <InputField
                        { ...register("email") }
                        type='email'
                        hint="john@gmail.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="">Password</label>
                        <InputField
                        { ...register("password") }
                        type='password'
                        hint="xxxxxx"
                        />
                    </div>
                    <div className='flex items-center justify-between'>
                        <ActionButton state={loading} text={"Login"} />
                        <Link className='text-blue-700 hover:underline' to={'/auth/forgot-password'}>Forgot Password?</Link>
                    </div>
                </form>
                <Divider />
                <div className='my-5'>
                    Don't have an account? <Link className='text-blue-700 hover:underline' to={'/auth/register'}>Create account</Link>
                </div>
            </div>
        </div>
        </AuthLayout>
    )
}

export default Login
