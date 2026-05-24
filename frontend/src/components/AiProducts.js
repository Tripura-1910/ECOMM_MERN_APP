import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SummaryApi from "../common";

const AIRecommendedProducts = () => {

  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(false)

  const fetchRecommendedProducts = async () => {

    try{

      setLoading(true)

      const response = await fetch(
        SummaryApi.aiProductsRecommendation.url,
        {
          method: SummaryApi.aiProductsRecommendation.method,
          credentials:"include"
        }
      )

      const data = await response.json()

      if(data.success){
        setProducts(data.products)
      }

    }catch(error){
      console.log(error)
    }finally{
      setLoading(false)
    }

  }

  useEffect(()=>{
    fetchRecommendedProducts()
  },[])

  if(loading){
    return (
      <div className="p-4 text-gray-500">
        Loading recommendations...
      </div>
    )
  }

  return (

    <div className="mt-6 p-4">

      {/* Section Title */}

      <h2 className="text-xl font-semibold mb-4">
        Based on your interests, you might like these products
      </h2>

      {/* Horizontal Scroll Container */}

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none ai-horizontal-scroll">

        {products.map(product => (

          <Link
            key={product._id}
            to={"/product-details-two/"+product._id}
            className="min-w-[180px] bg-white border rounded-xl shadow hover:shadow-lg transition p-3"
          >

            {/* Product Image */}

            <img
              src={product.productImage?.[0]}
              alt={product.productName}
              className="w-full h-32 object-cover rounded"
            />

            {/* Product Name */}

            <p className="mt-2 text-sm font-medium line-clamp-2">
              {product.productName}
            </p>

            {/* Price */}

            <p className="text-blue-600 font-semibold mt-1">
              ₹{product.sellingPrice}
            </p>

          </Link>

        ))}

      </div>

    </div>

  )

}

export default AIRecommendedProducts