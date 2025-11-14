import React from 'react'
import { MdOutlineRemoveCircleOutline } from "react-icons/md";
import { useDispatch } from 'react-redux';

function Car({name, price, image, id}) {
 
    let dispatch=useDispatch()


  return (
    <div className='w-[90%] max-h-[150px]  flex items-center justify-between  shadow-2xl rounded-[30px] mt-10 '>
        {/* l */}
      <div className="left-card flex items-center justify-center gap-4 p-4 ">
        <img src={image} alt="" className='max-w-[50%] h-[100px]  ' />
        <div className="name-price">
            <span className='flex flex-col gap-[10px] text-[20px] font-semibold '>{name}</span>
            <span>Rs{price}/-</span>
        </div>
      </div>





        {/* r */}
      <div className="right-card" >
        <button   className='bg-red-800 text-white pt-[10px] pr-[20px] pl-[20px] pb-[10px] text-[18px] flex items-center justify-center rounded-[30px] hover:bg-red-600 transition-all duration-100 ' onClik={()=>{
            dispatch(RemoveItem(id))
        }} >Remove <MdOutlineRemoveCircleOutline /> </button>
      </div>
    </div>
  )
}

export default Car
