import React from 'react'
import { Link, Outlet } from 'react-router-dom' 
import '../App.css'
const Layout = () => {
  return (
    <div>
        <ul>
            <li>
                <Link to={"/"}>Home</Link>
            </li>
            <li>
                <Link to={"/about"}>About</Link>
            </li>
        </ul>
        <div>
            <Outlet />
        </div>
    </div>
  )
}

export default Layout