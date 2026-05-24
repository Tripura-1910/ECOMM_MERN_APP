import React, { useContext, useEffect, useState } from 'react'
import SummaryApi from '../common';
import Context from '../context';
import displayINRCurrency from '../helpers/displayCurrency';
import { MdDeleteForever } from "react-icons/md";
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {

  const [data,setData] = useState([])
  const [loading,setLoading] = useState(false)
  const context = useContext(Context)
  const navigate = useNavigate()
  const loadingCart = new Array(context.cartProductCount).fill(null)


  const fetchData = async() => {
      setLoading(true)
      const response = await fetch(SummaryApi.cartViewProduct.url, {
        method : SummaryApi.cartViewProduct.method,
        credentials : 'include',
        headers : {
            "content-type" : "application/json"
        },
      })

      setLoading(false)

      const responseData = await response.json()

      if(responseData.success){
        setData(responseData.data)
      }
     
  }

  useEffect(()=>{
    fetchData()
  },[])

  
  const increaseCartQty = async(id,qty) => {
    const response = await fetch(SummaryApi.updateCartProductQuantity.url,{
      method : SummaryApi.updateCartProductQuantity.method,
      credentials : 'include',
      headers :  {
        "content-type" : "application/json"
      },
      body : JSON.stringify({
        _id : id,
        quantity : qty + 1
      })
    })

    const responseData = await response.json()

    if(responseData.success){
        toast.success(responseData?.message)
        fetchData()
      }

  }

  const decreaseCartQty = async(id,qty) => {
     const response = await fetch(SummaryApi.updateCartProductQuantity.url,{
      method : SummaryApi.updateCartProductQuantity.method,
      credentials : 'include',
      headers :  {
        "content-type" : "application/json"
      },
      body : JSON.stringify({
        _id : id,
        quantity : qty - 1
      })
    })

    const responseData = await response.json()

    if(responseData.success){
        toast.success(responseData?.message)
        fetchData()
      }

  }

  const deleteSingleCartProduct = async(id) =>{
    const response = await fetch(SummaryApi.deleteCartProducts.url,{
      method : SummaryApi.deleteCartProducts.method,
      credentials : 'include',
      headers : {
        "content-type" : "application/json"
      },
      body : JSON.stringify({
        _id : id
      })
    })

    const responseData = await response.json()

    if(responseData.success){
        toast.success(responseData?.message)
        fetchData()
        context.fetchUserAddToCart()
      }
  }

  const totalQty = data.reduce((previousValue,currentValue) => previousValue + currentValue.quantity,0)

  const totalPrice = data.reduce((preve,curr)=> preve + (curr.quantity * curr?.productId?.sellingPrice),0)

  const handleContinueButton=()=>{
    navigate("/order-confirmation")

  }


  return (
    <div className='container mx-auto px-4'>

       <div className='text-center text-lg font-semibold my-3'>
         {
            data.length === 0 && !loading && (
            <p className='bg-white py-5'>Oops!....No Data Found...</p>
            )
        }
       </div>

       <div className='flex flex-col lg:flex-row gap-10 lg:justify-between p-4'>
         {/** view cart product */}
         <div className='w-full max-w-3xl'>

            {
                loading ? (
                  loadingCart.map(el => {
                   return (
                    <div className='w-full bg-slate-200 h-32 my-2 border border-slate-300 animate-pulse rounded'>
                        
                   </div>
                   )
                  })
                    
                ) : (
              data.map((product,index)=>{
                return (
                <div key={product?._id+"Add To Cart Loading"} className='w-full bg-white h-32 my-2  rounded grid grid-cols-[128px,1fr]'>
                     <div className='w-32 h-32 bg-slate-200'>
                       <img src={product?.productId?.productImage[0]} className='w-full h-full object-scale-down mix-blend-multiply p-1'/>
                     </div>  
                     <div className='px-4 py-2 relative'>
                      <div className='absolute right-0 text-red-600 rounded-full p-2 hover:bg-red-600 hover:text-white cursor-pointer' onClick={()=>deleteSingleCartProduct(product?._id)}>
                       <MdDeleteForever className='text-xl'/>
                      </div>
                      <h2 className='text-lg lg:text-xl text-ellipsis line-clamp-1'>{product?.productId?.productName}</h2>
                      <p className='capitalize text-slate-500'>{product?.productId?.categoryName}</p>
                     <div className='flex items-center justify-between'>
                       <p className='text-red-600 font-medium text-lg'>{displayINRCurrency(product?.productId?.sellingPrice)}</p>
                        <p className='text-slate-600 font-semibold text-lg'>{displayINRCurrency(product?.productId?.sellingPrice * product?.quantity)}</p>
                     </div>
                      <div className='flex items-center gap-3 mt-1'>
                        <button className='border border-red-600 text-red-600 hover:bg-red-600 hover:text-white w-6 h-6 flex justify-center items-center rounded' onClick={()=>decreaseCartQty(product?._id,product?.quantity)}>-</button>
                        <span>{product?.quantity}</span>
                        <button className='border border-blue-600 text-blue-600  hover:bg-blue-600 hover:text-white w-6 h-6 flex justify-center items-center rounded' onClick={()=>increaseCartQty(product?._id,product?.quantity)}>+</button> 
                      </div>
                     </div>  
                </div>
                )
              })
                )
            }

         </div>

         {/** Summary Details */}
       <div className='mt-5 lg:mt-0 w-full max-w-md'>
          {
          loading ? (

         <div className='h-36 bg-slate-200 border border-slate-300 animate-pulse'>
          
         </div>

          ) : (
         <div className='h-36 bg-white'>
          <h2 className='text-white bg-red-600 px-4 py-1'>Summary</h2>
          
          <div className='flex items-center justify-between gap-2 px-4 font-medium text-lg text-slate-600'>
            <p>Quantity</p>
            <p>{totalQty}</p>
          </div>
          
          <div className='flex items-center justify-between gap-2 px-4 font-medium text-lg text-slate-600'>
            <p>Total Price</p>
            <p>{displayINRCurrency(totalPrice)}</p>
          </div>

          <button className='border border-blue-600  p-4  text-blue-600 w-full hover:bg-blue-600 hover:text-white' onClick={handleContinueButton}>Continue</button>
         
         
         </div> 
          )
         }
       </div>
        

       </div>

    </div>
  )
}

export default Cart