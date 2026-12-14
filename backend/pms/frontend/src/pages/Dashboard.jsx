import React from 'react'
import { useAuth } from '../store/useAuth.js'
import { ActionButton } from '../components/CompLibrary'

const Dashboard = () => {

  const logout = useAuth(state => state.logout)
  const handleLogout = () => {
    logout()
  }
  return (
    <div>
      Dashboard page
      <ActionButton text="Logout" onClick={handleLogout} />
    </div>
  )
}

export default Dashboard
