import React, { useEffect, useState } from 'react'

import SummaryApi from '../../common'

import SellerUploadProducts from '../../components/SellerUploadProduct'
import SellerProductCard from '../../components/SellerProductCards'

const SellerProducts = () => {
  const [openUploadProduct,setOpenUploadProduct] = useState(false)
  const [allProduct, setAllProduct] = useState([])

  const fetchAllProduct = async() => {
    const response = await fetch(SummaryApi.sellerGetProduct.url,{
      method: SummaryApi.sellerGetProduct.method,
      credentials: "include"
    })
    const dataResponse = await response.json()

    console.log("dataResponse", dataResponse)

    setAllProduct(dataResponse?.data || [])
  }

  useEffect(()=>{
    fetchAllProduct()
  },[])



  return (
    <div>
      <div className='bg-white py-2 px-4 flex justify-between items-center'>
        <h2 className='font-bold text-lg'>All Products</h2>
        <button className='border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all py-1 px-3 rounded-full'
        onClick={() => setOpenUploadProduct(true)}
        >Upload Product</button>
      </div>


      
      <div className='flex items-center flex-wrap gap-5 py-4 pb-4 h-[calc(100vh-190px)]  overflow-y-scroll'>

      {
        allProduct.map((product,index)=> {
          return(
            <SellerProductCard data={product} key={index+"allProduct"} fetchData={fetchAllProduct}/>
            
          )
        })
      }

      </div>




      {
        openUploadProduct && (
           <SellerUploadProducts onClose={() => setOpenUploadProduct(false)} fetchData={fetchAllProduct}/>
        )
      }

    </div>
  )
}

export default SellerProducts