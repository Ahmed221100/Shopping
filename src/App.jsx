import React from 'react'
import Login from './Components/Login/Login'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Components/Home/Home'
import MainLayout from './Components/MainLayout/MainLayout'
import Products from './Components/Products/Products'
import Users from './Components/Users/Users'
import NotFound from './Components/NotFound/NotFound'
import ProtectedRoutes from './Components/ProtectedRoutes/ProtectedRoutes'
import Nav from './Components/MainLayout/Nav'
import Details from './Components/Details/Details'
import AppProvider from './Context/storeContext'
import { ToastContainer } from 'react-toastify'
import Cart from './Components/Cart/Cart'

export default function App() {

  const CustomIcon = ({ isLoading, type }) => {
  if (isLoading) return <span>⏳</span>;

  switch (type) {
    case "success":
      return <span>✅</span>;
    case "error":
      return <span>❌</span>;
    case "warning":
      return <span>⚠️</span>;
    case "info":
      return <span>ℹ️</span>;
    default:
      return <span></span>;
  }
};

  const routes = createBrowserRouter([
    {
      path:'/', element:<MainLayout/>, children:[
        { index:true, element:<ProtectedRoutes><Home/></ProtectedRoutes> },
        { path:'home', element:<ProtectedRoutes><Home/></ProtectedRoutes> },
        { path:'products', element:<ProtectedRoutes><Products/></ProtectedRoutes> },
        { path:'user', element:<ProtectedRoutes><Users/></ProtectedRoutes> },
        {
          path:'details/:id', element:<ProtectedRoutes><Details/></ProtectedRoutes>
        },
        {
path:'cart', element:<ProtectedRoutes><Cart/></ProtectedRoutes>
        },
        { path:'*', element:<NotFound/> }
      ]
    },
    {
      path:'/',element:<Nav/>,children:[
        {
          path:'login', element:<Login/>
        },
        
      ]  // ✅ Login هنا
    }
  ])

  return<>
  <AppProvider>  <RouterProvider router={routes}/></AppProvider>
          <ToastContainer 
position="top-center"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
        icon={CustomIcon}

           />

  
  </>
  
}
