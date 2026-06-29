import React from 'react'
import {ChevronDown} from "lucide-react";

const Navbar = () => {
  return (
        <>
      
        <div className="navbar">
          <div className="left">
              <img src="https://plain-apac-prod-public.komododecks.com/202606/28/C9HCLTjfbZEw8ipFf8gj/image.png" alt="" />
              <h3>Diddlers Hub</h3>
          </div>
          <div className="right">
              <ul>
                <li>Home</li>
                <li style={{color: "rgb(33, 87, 214)"}}> Milfs near you <ChevronDown size={16} /></li>
                <li>Search</li>
                <li>Login</li>
              </ul>
          </div>
        </div>
      
    </>
  )
}

export default Navbar