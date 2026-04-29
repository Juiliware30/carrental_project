import React, { useEffect } from 'react'
import NavBarOwner from '../../components/owner/NavBarOwner'
import Sidebar from '../../components/owner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {
const {isOwner, navigate, user} = useAppContext()

useEffect(()=>{
  const token = localStorage.getItem('token')
  if (!token) {
    navigate('/')
  } else if (user && !isOwner) {
    navigate('/')
  }
},[isOwner, user, navigate])

  return (
    <div className='flex flex-col'>
      <NavBarOwner/>
      <div className='flex'>
        <Sidebar/>
        <Outlet/>

      </div>
    </div>
  )
}

export default Layout