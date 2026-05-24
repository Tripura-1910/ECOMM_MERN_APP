import React, { useEffect, useRef, useState } from "react";
import SummaryApi from "../common";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import addToCart from "../helpers/addToCart";
import { Link } from "react-router-dom";


const RecommendedProducts = () => {

  const [products, setProducts] = useState([])
  const scrollRef = useRef();

  const fetchRecommendedProducts = async () => {
    try {

      const response = await fetch(
        SummaryApi.recommendedProducts.url,
        {
          method: "GET",
          credentials: "include"
        }
      );

      const dataResponse = await response.json();

      if (dataResponse.success) {
        setProducts(dataResponse.data);
      }

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRecommendedProducts();
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto px-4 my-12">

      {/* Section Header */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-semibold">
            Recommended For You
          </h2>
          <p className="text-gray-500 text-sm">
            Based on your purchase history
          </p>
        </div>

        <div className="flex gap-2">

          <button
            onClick={scrollLeft}
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={scrollRight}
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
          >
            <FaChevronRight />
          </button>

        </div>
      </div>

      {/* Product Slider */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-none ai-horizontal-scroll"
      >

        {products.map((product) => (
          <Link to={"/product-details/"+product?._id} 
            key={product._id}
            className="min-w-[220px] bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300"
          >

            {/* Product Image */}
            <div className="h-48 bg-gray-100 flex items-center justify-center rounded-t-xl">
              <img
                src={product.productImage[0]}
                alt={product.productName}
                className="h-full object-contain p-4 mix-blend-multiply"
              />
            </div>

            {/* Product Details */}
            <div className="p-4">

              <h3 className="text-sm font-medium line-clamp-2">
                {product.productName}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                {product.brandName}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-2 text-yellow-500 text-sm">
                <FaStar />
                {product.averageRating || 0}
                <span className="text-gray-500 text-xs">
                  ({product.totalReviews})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-red-600 font-semibold">
                  ₹{product.sellingPrice}
                </span>

                <span className="text-gray-400 line-through text-sm">
                  ₹{product.price}
                </span>
              </div>

              {/* Button */}
              <button className="mt-3 w-full bg-black text-white py-1.5 rounded-lg hover:bg-gray-800 text-sm">
                View Product
              </button>

            </div>

          </Link>
        ))}

      </div>

    </div>
  );
};

export default RecommendedProducts