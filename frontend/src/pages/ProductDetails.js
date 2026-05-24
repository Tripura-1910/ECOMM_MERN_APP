import React, { useCallback, useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import SummaryApi from '../common'
import { FaStar } from "react-icons/fa";
import { FaStarHalf } from "react-icons/fa";
import displayINRCurrency from '../helpers/displayCurrency';
import CategoryWiseProductDisplay from '../components/CategoryWiseProductDisplay';
import addToCart from '../helpers/addToCart';
import Context from '../context';
import ProductReviews from '../components/ProductReviews';
import { useSelector } from 'react-redux';
import AIRecommendedProducts from '../components/AiProducts';

const ProductDetails = () => {

  const [data, setData] = useState({
    productName: "",
    brandName: "",
    categoryName: "",
    productImage: [],
    description: "",
    price: "",
    sellingPrice: "",
  })

  const user = useSelector((state) => state?.user?.user)

  const [loading, setLoading] = useState(true)
  const params = useParams()
  const productImageListLoading = new Array(4).fill(null)
  const [activeImage,setActiveImage] = useState("")
  const navigate = useNavigate()

  const [zoomImageCoordinate,setZoomImageCoordinate] = useState({
    x : 0,
    y : 0
  })

  const [zoomImage,setZoomImage] = useState(false)


  const { fetchUserAddToCart } = useContext(Context)

  const handleAddToCart = async(e,id)=>{
      await addToCart(e,id)
      await fetchUserAddToCart()
     }

  const fetchProductDetails = async () => {
    
      setLoading(true)

      const response = await fetch(SummaryApi.fetchProductDetails.url,
        {
          method: SummaryApi.fetchProductDetails.method,
          headers: {
            "content-type": "application/json"
          },
          body: JSON.stringify({
            productId: params.id
          })
        })

      setLoading(false)  

      const dataResponse = await response.json()
     
      setData(dataResponse?.data)
      setActiveImage(dataResponse?.data?.productImage[0])
      
    }

const handleAddToWishlist = async (e, id) => {
  e.preventDefault();

  try {
    const response = await fetch(SummaryApi.addToWishBag.url, {
      method: SummaryApi.addToWishBag.method,
      headers: {
        "content-type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ productId: id  }),
    });

    const dataResponse = await response.json();

    console.log("Wishlist Response:", dataResponse); // ✅ ADD THIS

    if (dataResponse.success) {
      alert("Added to Wishlist ❤️");
    } else {
      alert(dataResponse.message || "Error adding to wishlist");
    }

  } catch (err) {
    console.error("Wishlist error:", err);
  }
};
  

  useEffect(() => {
      fetchProductDetails()
  }, [])  

  const handleMouseEnterProduct = (imageURL)=>{
    setActiveImage(imageURL)
  }

 
  const handleZoomImage = useCallback((e)=>{
    setZoomImage(true)
    const { left, top, width, height } = e.target.getBoundingClientRect()
    

    const x = (e.clientX - left) / width
    const y = (e.clientY - top) / height

    setZoomImageCoordinate({
      x,
      y
    })
    
  },[zoomImageCoordinate])

  const handleLeaveImageZoom = ()=>{
    setZoomImage(false)
  }

  const handleBuyButton = async(e,id)=>{
    await addToCart(e,id)
    fetchUserAddToCart()
    navigate("/user-cart")
    
  }

  return (
<div className='container mx-auto p-4'>

 <div className='min-h-[200px] flex flex-col lg:flex-row gap-4'>

  {/** product Images */}
  <div className='h-96 flex flex-col lg:flex-row-reverse gap-4'>

    <div className='h-[300px] w-[300px] lg:h-96 lg:w-96 bg-slate-200 rounded-md relative p-2'>
       <img src={activeImage} className='h-full w-full object-scale-down mix-blend-multiply' onMouseMove={handleZoomImage} onMouseLeave={handleLeaveImageZoom}/>

      {/** Product zoom */}
      
      {
        zoomImage && (
          <div className='hidden lg:block absolute overflow-hidden min-w-[500px] min-h-[400px] bg-slate-200 p-1 -right-[510px] top-0'>
        <div 
        className='w-full h-full min-h-[400px] min-w-[500px] mix-blend-multiply'
        style={{
          backgroundImage : `url(${activeImage})`,
          backgroundRepeat : 'no-repeat',
          backgroundPosition: `${zoomImageCoordinate.x * 100}% ${zoomImageCoordinate.y * 100}%`


          

        }}
        >

        </div>
      </div>
        )
      }

      

    </div>

    <div className='h-full'>
      {
        loading ? (
        <div className='flex gap-2 lg:flex-col overflow-scroll scrollbar-none h-full'>
          {
              productImageListLoading.map((el,index) =>{
            return(
             <div className='h-20 w-20 bg-slate-200 rounded animate-pulse' key={"loadingImage"+index}>

             </div>
            )
          })
          }
        </div>
          
        ) : (
           <div className='flex gap-2 lg:flex-col overflow-scroll scrollbar-none h-full'>
          {
              data?.productImage?.map((imgURL, index) =>{
            return(
             <div className='h-20 w-20 bg-slate-200  p-1 rounded-md' key={imgURL}>
              <img src={imgURL} className='w-full h-full object-scale-down mix-blend-multiply cursor-pointer' onMouseEnter={()=>handleMouseEnterProduct(imgURL)} onClick={()=>handleMouseEnterProduct(imgURL)}/>
             </div>
            )
          })
          }
        </div>
        )
      }
    </div>
  </div>

  {/** product details */}
  {
    loading ? (
    <div className='grid gap-1 w-full'>
    <p className='bg-slate-200  h-6 lg:h-10 rounded-full inline-block w-full animate-pulse'></p>
    <h2 className='text-2xl lg:text-4xl font-medium animate-pulse h-6 lg:h-10 bg-slate-200 w-full rounded-full'></h2>
    <p className='capitalize text-slate-400 bg-slate-200 min-w-[100px] animate-pulse h-6 lg:h-10 w-full rounded-full'></p>

    <div className='flex text-amber-300 bg-slate-200 h-6 lg:h-10 items-center gap-1 animate-pulse rounded-full w-full'>
      
    </div>

    <div className='flex gap-2 items-center text-2xl lg:text-3xl font-medium my-1 h-6 lg:h-10 animate-pulse w-full'>
       <p className='text-red-600 bg-slate-200 w-full'></p>
       <p className='text-slate-400 line-through bg-slate-200 w-full'></p>
    </div>

   <div className='flex items-center gap-3 my-2 w-full'>
    <button className='h-6 lg:h-10 px-10 bg-slate-200 rounded  animate-pulse w-full'></button>
    <button className='h-6 lg:h-10 px-10 bg-slate-200 rounded  animate-pulse w-full'></button>
   </div>

   <div className='w-full'>
    <p className='text-slate-600 font-medium my-1 h-6 lg:h-10 bg-slate-200 rounded  animate-pulse w-full'></p>
    <p className='text-slate-600 font-medium my-1 h-10 lg:h-14 bg-slate-200 rounded  animate-pulse w-full'></p>
   </div>

  </div>
    ) : (
      <div className='flex flex-col gap-2'>
    <p className='bg-red-200 text-red-600 px-2 rounded-full inline-block w-fit'>{data?.brandName}</p>
    <h2 className='text-2xl lg:text-4xl font-medium'>{data?.productName}</h2>
    <p className='capitalize text-slate-400'>{data?.categoryName}</p>

    <div className='flex text-amber-300 items-center gap-1'>
      <FaStar/>
      <FaStar/>
      <FaStar/>
      <FaStar/>
      <FaStarHalf/>
    </div>
     <div
      className={`flex items-center gap-1 ${
       data?.quantity === 0 ? "text-red-500" : "text-green-500"
       }`}
     >
     <p>
    {data?.quantity === 0
      ? "Out of Stock"
      : `In Stock (${data?.quantity})`}
    </p>
   </div>

    <div className='flex gap-2 items-center text-2xl lg:text-3xl font-medium my-2'>
       <p className='text-red-600'>{ displayINRCurrency(data?.sellingPrice) }</p>
       <p className='text-slate-400 line-through'>{ displayINRCurrency(data?.price) }</p>
    </div>

 <div className='flex items-center gap-3 my-2 flex-wrap'>
  <button
    className='border-2 border-red-600 rounded px-3 py-1 min-w-[120px] text-red-600 font-medium hover:bg-red-600 hover:text-white'
    onClick={(e)=>handleBuyButton(e, data?._id)}
  >
    Buy
  </button>

  <button
    className='border-2 border-red-600 rounded px-3 py-1 min-w-[120px] font-medium text-white bg-red-600 hover:text-red-600 hover:bg-white'
    onClick={(e)=>handleAddToCart(e, data?._id)}
  >
    Add To Cart
  </button>

  
</div>

   <div>
    <p className='text-slate-600 font-medium my-1'>Description : </p>
    <p>{data?.description}</p>
    
   </div>

  </div>
    )
  }

  
    
  

 </div>


 {
  data.categoryName && (
    <CategoryWiseProductDisplay categoryName={data?.categoryName} heading={"Recommended Products"}/>
  )
 }

 
  

  <div>
    <ProductReviews productId={data?._id}/>
  </div>

  <div>
    {
      user?._id && (
        <AIRecommendedProducts/>
      )
     }
  </div>

</div>
  )
}

export default ProductDetails