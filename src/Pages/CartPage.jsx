import Car from '../Component/Car'
// import CartCart from '../Component/CartCart'
import { useSelector } from 'react-redux'
import { MdReportGmailerrorred } from "react-icons/md";


const CartPage = () => {

let items = useSelector(state=>state)

  return (
    <div className='w-full min-h[100vh] '>
        {items.cart.length<=0?<div className='flex justify-center items-center m-auto flex-col mt-[200px]'>
           <MdReportGmailerrorred  className='text-[100px] font-semibold text-red-700 flex justify-center items-center m-auto'/> 
           <h1 className='text-[40px] font-bold text-red-700'>opps...! still cart is empty</h1>
        </div>
        :
        <div className="flex items-center justify-center flex-col gap-1">
            {items.cart.map((item)=>(
                <Car name={item.name} image={item.image} price={item.price} id={item.id}/>
            ))}
        </div>
        }

      
    </div>
  )
}

export default CartPage
