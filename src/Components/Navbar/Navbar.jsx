import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { AppContext } from '../../Context/storeContext'
export default function Navbar() {
  const{counter,setCounter}=useContext(AppContext)
 

  return (
    <>
<nav className="navbar navbar-expand-lg m-0 px-5">
  <div className="container-fluid">
    <Link className="navbar-brand px-3" to="/">
      <img className="w-100" src={logo} alt="logo" />
    </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
        <li className="nav-item">
          <Link className="nav-link text-white px-3" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white px-3" to="/products">Products</Link>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle text-white px-3" to="#" role="button" data-bs-toggle="dropdown">
            Departments
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="#">Action</Link></li>
            <li><Link className="dropdown-item" to="#">Another action</Link></li>
            <li><hr className="dropdown-divider" /></li>
            <li><Link className="dropdown-item" to="#">Something else here</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white px-3" to="/user">Users</Link>
        </li>
        <li className="nav-item">
          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
           
          </form>
        </li>
        <li className="nav-item  position-relative">
          <Link className="nav-link text-white px-3" to="/cart">
            <i className="fa-solid fa-bag-shopping fs-4"></i>
            <span className="position-absolute top-0 start-75 translate-middle badge rounded-pill bg-danger">
           {
            counter 
            ? counter
            : ""
           }
            </span>
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white px-3" to="/login">
            <i className="fa-solid fa-door-open fs-4"></i>
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

    </>
  )
}
