import React from 'react'
import { APP_NAME_LC } from '../utils/strings.js'

const AuthLayout = ({children}) => {
  return (
    <div>
        <div className='m-5 italic text-lg text-green-700 font-bold'>{APP_NAME_LC}</div>
        <div className='w-1/3 mx-auto'>
            {children}
        </div>
    </div>
  )
}

export default AuthLayout
