import React from 'react'
import AdminNavBar from '../../components/AdminNavBar'
import AdminSideBar from '../../components/AdminSideBar'
import { Outlet } from 'react-router-dom'

const layout = () => {
  return (
    <div > 
      <AdminNavBar/>
      <div className='flex'>
        <AdminSideBar/>
        <div className='flex-1 px-4 py-10 md:px-10 h-[calc(100vh-64px)] overflow-y-auto'> 
        <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default layout