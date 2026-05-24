import React, { useContext, useEffect, useRef, useState } from 'react'
import fetchCategoryWiseProduct from '../helpers/fetchCategoryWiseProduct'
import displayINRCurrency from '../helpers/displayCurrency'
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import addToCart from '../helpers/addToCart';
import Context from '../context';



const VerticalCardProduct = ({categoryName, heading}) => {
    const [data,setData] = useState([])
    const [loading,setLoading] = useState(true)
    const loadingList = new Array(13).fill(null)


    const [scroll,setScroll] = useState(0)
    const scrollElement = useRef()


  const { fetchUserAddToCart } = useContext(Context)

  const handleAddToCart = async(e,id)=>{
      await addToCart(e,id)
      await fetchUserAddToCart()
     }

  const fetchData = async () => {
  setLoading(true)

  const categoryProduct = await fetchCategoryWiseProduct(categoryName)

  console.log("API RESPONSE:", categoryProduct)

  setLoading(false)

  setData(categoryProduct?.data || [])
}

    useEffect(()=>{
       fetchData()
    },[categoryName])

    const scrollRight = () =>{
        scrollElement.current.scrollLeft += 300
    }

     const scrollLeft = () =>{
        scrollElement.current.scrollLeft -= 300
    }


  return (
    <div className='container mx-auto px-5 my-6 relative '> 

    <h2 className='text-2xl font-semibold py-4'>{heading}</h2>


<div className='flex items-center gap-4 md:gap-6 overflow-x-scroll scrollbar-none transition-all ai-horizontal-scroll' ref={scrollElement}>

    <button  className='bg-white shadow-md rounded-full p-1 absolute left-0 text-lg hidden md:block' onClick={scrollLeft}><FaAngleLeft/></button>
    <button  className='bg-white shadow-md rounded-full p-1 absolute right-0 text-lg hidden md:block' onClick={scrollRight}><FaAngleRight/></button>
    
    {
        loading ? (
          loadingList.map((product,index) => {
            return(
             <div className='w-full min-w-[280px]  md:min-w-[320px] max-w-[280px] md:max-w-[320px]  bg-white rounded-sm shadow-md'>
        <div className='bg-slate-200 h-48 p-4 min-w-[280px] md:min-w-[145px] flex justify-center items-center animate-pulse'>
          
        </div>
        <div className='p-4 grid gap-3'>
           <h2 className='font-medium text-md md:text-lg text-ellipsis line-clamp-1 bg-slate-200 animate-pulse py-3 p-1 rounded-full'></h2>
           <p className='capitalize text-slate-500 bg-slate-200 animate-pulse p-1 py-3 rounded-full'></p>
           <div className='flex gap-3 text-xs'>
            
              <p className='text-red-600 font-medium bg-slate-200 animate-pulse py-3 rounded-full w-full'></p>
              <p className='text-slate-500 line-through bg-slate-200 animate-pulse py-3 rounded-full w-full'></p>
               

           </div>
           <button className='bg-slate-200 text-white px-5 py-3 rounded-full text-md font-medium animate-pulse h-full w-full'></button>

        </div>
      </div>
            )
        })
        ) : (
           data.map((product,index) => {
            return(
             <Link to={"/product-details/"+product?._id}  className='w-full min-w-[280px]  md:min-w-[320px] max-w-[280px] md:max-w-[320px]  bg-white rounded-sm shadow-md'>
        <div className='bg-slate-200 h-48 p-4 min-w-[280px] md:min-w-[145px] flex justify-center items-center'>
            <img src={product?.productImage[0]} className='object-scale-down h-full hover:scale-110 transition-all mix-blend-multiply'/>
        </div>
        <div className='p-4 grid gap-3'>
           <h2 className='font-medium text-md md:text-lg text-ellipsis line-clamp-1'>{product?.productName}</h2>
           <p className='capitalize text-slate-500'>{product?.categoryName}</p>
           <div className='flex gap-3 text-xs'>

              <p className='text-red-600 font-medium'>{ displayINRCurrency(product?.sellingPrice) }</p>
              <p className='text-slate-500 line-through'>{ displayINRCurrency(product?.price) }</p>
               

           </div>
           <button className='bg-red-500 hover:bg-red-700 text-white px-3 py-0.5 rounded-full text-md font-medium' onClick={(e)=>handleAddToCart(e, product?._id)}>Add to Cart</button>

        </div>
      </Link>
            )
        })
        )
        
    }
</div>

      


    </div>
  )
}

export default VerticalCardProduct