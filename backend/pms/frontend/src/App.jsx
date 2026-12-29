import React from 'react'
import { BrowserRouter, Route, Routes } from  'react-router'
import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import Dashboard from './pages/Dashboard'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import ProtectedRoutes from './utils/ProtectedRoutes'
import AuthRoutes from './utils/AuthRoutes'
import LandingPage from './pages/LandingPage'
import Customers from './pages/customers/Customers'
import AddCustomer from './pages/customers/AddCustomer'
import EditCustomer from './pages/customers/EditCustomer'
import Projects from './pages/projects/Projects'
import AddProject from './pages/projects/AddProject'
import EditProject from './pages/projects/EditProject'
import Tasks from './pages/tasks/Tasks'
import AddTask from './pages/tasks/AddTask'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthRoutes />}>
          <Route path='/auth/register' element={<Register />}/>
          <Route path='/auth/login' element={<Login />}/>
          <Route path='/auth/forgot-password' element={<ForgotPassword />} />
          <Route path='/auth/reset-password' element={<ResetPassword />} />
        </Route>
        <Route path="/" element={<LandingPage />} index/>
        <Route element={<ProtectedRoutes />}>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/customers' element={<Customers />} />
          <Route path='/customers/add' element={<AddCustomer />} />
          <Route path='/customers/edit/:id' element={<EditCustomer />} />

          
          <Route path='/projects' element={<Projects />} />
          <Route path='/projects/add' element={<AddProject />} />
          <Route path='/projects/edit/:id' element={<EditProject />} />

          <Route path='/tasks' element={<Tasks />} />
          <Route path='/tasks/add' element={<AddTask />} />
          {/* <Route path='/tasks/edit/:id' element={<EditProject />} /> */}

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
