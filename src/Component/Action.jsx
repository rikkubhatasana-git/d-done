import React from 'react'
import { useDispatch } from "react-redux"
import { AddIteem } from '../Redux/CartSlice'


const Action = ({image, price, name, id }) => {

  let dispatch=useDispatch()



  return (
    
      <div className='w-[200px] h-[350px] bg-gray-800 flex justify-between items-center  flex-col px-2 py-2 shadow-xl rounded-[20px]'>
      <img src={image} alt="" className='w-full max-h-[50%] p-[20px]' />
      <div className="flex items-center justify-center flex-col font-[18px] mt-2">
        <span className='text-white'>{name}</span>
        <span className="price text-green-500">Rs {price}/-</span>
        <button className='pt-2 pb-2 pr-5 pl-5 bg-gray-500 rounded-lg text-white  hover:opacity-85' onClick={()=>{dispatch(AddIteem({name:name,image:image,price:price,id:id}))}} >Add +</button>
      </div>
    </div>
    
  )
}

export default Action
