import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import Home from '../Home/Home'

export default function MainLayout() {
  return (
    <>
    <Navbar/>
<Outlet/>
<Footer/>

    </>
  )
}
