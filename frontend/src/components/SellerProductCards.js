import React, { useEffect, useState } from 'react'
import { MdModeEditOutline } from "react-icons/md";
import displayINRCurrency from '../helpers/displayCurrency';
import { MdDelete } from "react-icons/md";
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import SellerEditProduct from './SellerEditProduct';

const SellerProductCard = ({
    data,
    fetchData
}) => {
  const [editProduct,setEditProduct] = useState(false) 

  const handleDelete = async (_id) => {
  try {
      const response = await fetch(SummaryApi.deleteProduct.url, {
      method : SummaryApi.deleteProduct.method,
      credentials : 'include',
      headers : {
         "content-type" : "application/json"
      },
      body : JSON.stringify({ _id })
    })

    const data = await response.json();

      if(data.success) {
         toast.success(data.message)
         fetchData()
       }
   
        if(data.error) {
         toast.error(data.message)
       }

  } catch (error) {
    console.error(error);
  }
};

  
  return (
    <div className='bg-white p-4 rounded'>
     
    <div className='w-40'>
        <div className='w-fit mr-auto p-2 bg-red-100 hover:bg-red-600 rounded-full hover:text-white cursor-pointer' onClick={()=>handleDelete(data._id)}>
          <MdDelete />
     </div>
      <div className='w-32 h-32 flex justify-center items-center'>
         <img src={data?.productImage[0]} width={120} height={120} className='object-fill mx-auto h-full'/>
      </div>
     <h1 className='text-ellipsis line-clamp-2'>{data.productName}</h1>
       
     <div> 
      <p className='font-semibold'>
        {
          displayINRCurrency(data.sellingPrice)
        }
        
      </p>
     </div>

     
       <div className='w-fit ml-auto p-2 bg-green-100 hover:bg-green-600 rounded-full hover:text-white cursor-pointer' onClick={()=>setEditProduct(true)}>
        <MdModeEditOutline/>
      </div>
      
    </div>

   


    {
      editProduct && (
         <SellerEditProduct productData={data} onClose={()=>setEditProduct(false)} fetchData={fetchData}/>
      )
    }

   
    </div>


  )
}

export default SellerProductCard