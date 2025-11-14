import React from 'react'
import { FaSearch } from "react-icons/fa";
import { FaShopify } from "react-icons/fa6";
import {Link} from "react-router-dom"
import {  useSelector } from "react-redux"

const Nav = () => {

    let items=useSelector(state=>state)
    console.log(items)




  return (
    <div className='max-w-[1550px] bg-gray-300'>
      {/* f */}
      <div className="flex items-center justify-between p-[10px]">

        <div className="">
            <Link to="/" > <h1>d-done</h1>  </Link>
        </div>
         
         <div className="flex items-center justify-between">
            <input type="text" />
            <FaSearch />
         </div>

         <div className="">
           <Link to="/cart" > <FaShopify className='text-[40px]' /> </Link>
            <span>{items.cart.length}</span>
         </div>
      </div>


      {/* s */}
      
      <div className="flex items-center justify-around">
       <Link to="/">  <li>home</li> </Link>
       <Link to="/shop" > <li>shop</li> </Link>
       <Link to="/cart"> <li>cart</li>  </Link>
        <li>contect</li>
      </div>


    </div>
  )
}

export default Nav
