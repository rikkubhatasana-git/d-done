import React, { useState } from 'react'

import Product from '../Component/Action'
import { category } from '../category'
import { dummydata } from '../dummydata'

const Home = () => {
   
    let [cate,setCate] = useState(dummydata)
    function filterproduct(category){
        const updatedata = dummydata.filter((item)=>(item.category===category))
        setCate(updatedata)
    }


  return (
    <div>
      

      {/* action */}
      <h1>action</h1>
      <div className="category-section w-full flex-wrap flex items-center justify-center gap-[20px] mt-[20px]">
        {category.slice(0,5).map((item)=>(
            <div className='' onClick={()=>{
                filterproduct(item.name)
            }}>
            <img src={item.Image} alt="" className='h-[100px] w-[100px]' />
            <span>{item.name}</span>
            </div>
        ))}
      </div>

      {/* product */}
      <h1>top products</h1>
      <div className="product-section flex justify-center items-center flex-wrap p-[10px] w-full gap-[20px]">
        {cate.slice(0,7).map((item) => (
            <>
              <Product name={item.name} image={item.image} price={item.price} id={item.id} />
            </>
        ))}
      </div>
     
  




    </div>
  )
}

export default Home
