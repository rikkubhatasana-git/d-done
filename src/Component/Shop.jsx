import { useState } from 'react'
import { category } from '../category'
import { dummydata } from '../dummydata'
import Product from "./Action"
import { FaShopify } from "react-icons/fa6";


const Shop = () => {
 
     let [cate,setCate] = useState(dummydata)
        function filterproduct(category){
        if(category==="all"){
            setCate(dummydata)
            }else{
                const updatedata = dummydata.filter((item)=>(item.category===category))
            setCate(updatedata)
            } 
            
        }



  return (
    <div className='w-full min-h-[100vh] '>

        <div className=" flex justify-center items-center p-5">
            <h1 className='text-3xl text-black font-bold'>SHOP</h1>
             <FaShopify  className='text-6xl text-black'/>
        </div>
              <div className="category-section w-full flex-wrap flex items-center justify-center gap-[20px] mt-[20px]">
                {category.map((item)=>(
                    <div className='' onClick={()=>{
                        filterproduct(item.name)
                    }}>
                    <img src={item.Image} alt="" className='h-[100px] w-[100px]' />
                    <span>{item.name}</span>
                    </div>
                ))}
              </div>

              <h1>product</h1>
              <div className="product-section flex justify-center items-center flex-wrap p-[10px] w-full gap-[20px]">
        {cate.map((item) => (
            <>
              <Product name={item.name} image={item.image} price={item.price} id={item.id} />
            </>
        ))}
      </div>
      
    </div>
  )
}

export default Shop
