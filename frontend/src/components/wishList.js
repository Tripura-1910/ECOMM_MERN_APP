import React, { useEffect, useState } from "react";
import { Heart, Trash2 } from "lucide-react";
import SummaryApi from "../common";

const WishList = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Wishlist
  const fetchWishlist = async () => {
    try {
      const res = await fetch(SummaryApi.getUserWishList.url, {
        method: SummaryApi.getUserWishList.method,
        credentials: "include",
      });

      const data = await res.json();

      console.log("Wishlist API response:", data);

      setWishlistItems(data?.data || []);

    } catch (err) {
      console.error("Error fetching wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

const removeFromWishlist = async (wishlistId) => {
  try {
    const res = await fetch(
      `${SummaryApi.removeUserWishList.url}/${wishlistId}`,
      {
        method: SummaryApi.removeUserWishList.method,
        credentials: "include", // ✅ important for auth
      }
    );

    const data = await res.json();

    if (data.success) {
      // ✅ remove from UI
      setWishlistItems((prev) =>
        prev.filter((item) => item._id !== wishlistId)
      );
    } else {
      alert(data.message || "Failed to remove item");
    }

  } catch (err) {
    console.error("Error removing item:", err);
  }
};
  // ✅ Move to cart
  const moveToCart = async (item) => {
    try {
      await fetch(SummaryApi.moveToCartWishList.url, {
        method: SummaryApi.moveToCartWishList.method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          productId: item.productId?._id, // ✅ FIXED
        }),
      });

      // remove from wishlist
      setWishlistItems((prev) =>
        prev.filter((i) => i._id !== item._id)
      );

    } catch (err) {
      console.error("Error moving to cart:", err);
    }
  };

  

  useEffect(() => {
    fetchWishlist();
  }, []);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Heart className="text-red-500" /> My Wishlist
      </h1>

      {!wishlistItems || wishlistItems.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {wishlistItems.map((item) => {
            const product = item.productId;

            return (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-4"
              >
                <img
                  src={product?.productImage?.[0] || ""}
                  alt={product?.productName}
                  className="w-full h-40 object-contain rounded-xl mb-4"
                />

                <h2 className="text-lg font-semibold">
                  {product?.productName}
                </h2>

                <p className="text-gray-600 mb-4">
                  ₹{product?.sellingPrice}
                </p>

                <div className="flex justify-between">
                  <button
                    onClick={() => moveToCart(item)}
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                  >
                    Move to Cart
                  </button>

                  <button
                    onClick={() => removeFromWishlist(item._id)}
                    className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WishList;