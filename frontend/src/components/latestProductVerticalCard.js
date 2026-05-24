import React, { useContext, useEffect, useRef, useState } from "react";
import SummaryApi from "../common";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import displayINRCurrency from "../helpers/displayCurrency";
import Context from "../context";
import addToCart from "../helpers/addToCart";
import { Link } from "react-router-dom";

const LatestProducts = () => {

  const [products, setProducts] = useState([]);
  const scrollRef = useRef();

 const { fetchUserAddToCart } = useContext(Context)

 const handleAddToCart = async(e,id)=>{
      await addToCart(e,id)
      await fetchUserAddToCart()
}

  const fetchLatestProducts = async () => {
    try {

      const response = await fetch(SummaryApi.fetchLatestProducts.url);
      const dataResponse = await response.json();

      if (dataResponse.success) {
        setProducts(dataResponse.data);
      }

    } catch (error) {
      console.log("Error fetching latest products", error);
    }
  };

  useEffect(() => {
    fetchLatestProducts();
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto px-4 my-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Latest Products</h2>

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

      {/* Slider */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-none scroll-smooth ai-horizontal-scroll"
      >

        {products.map((product) => (
          <Link to={"/product-details/"+product?._id} 
            key={product._id}
            className="min-w-[220px] bg-white shadow-md rounded-lg hover:shadow-xl transition"
          >

            {/* Image */}
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <img
                src={product.productImage[0]}
                alt={product.productName}
                className="h-full object-contain p-3 mix-blend-multiply"
              />
            </div>

            {/* Details */}
            <div className="p-3">

              <h3 className="text-sm font-medium line-clamp-2">
                {product.productName}
              </h3>

              <p className="text-gray-500 text-xs">
                {product.brandName}
              </p>

              {/* Price */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-red-600 font-semibold">
                  {displayINRCurrency(product.sellingPrice)}
                </span>

                <span className="text-gray-400 line-through text-sm">
                  {displayINRCurrency(product.price)}
                </span>
              </div>

              <button className="mt-3 w-full bg-red-600 text-white py-1 rounded-full font-medium hover:bg-red-700 text-sm"
              onClick={(e)=>handleAddToCart(e, product?._id)}
              >
                Add to Cart
              </button>

            </div>

          </Link>
        ))}

      </div>

    </div>
  );
};

export default LatestProducts