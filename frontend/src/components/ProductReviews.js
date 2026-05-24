import React, { useEffect, useState } from "react";
import SummaryApi from "../common";

const ProductReviews = ({ productId }) => {

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    if (!productId) return;

    try {
      setLoading(true);

      const res = await fetch(
        `${SummaryApi.getProductReviews.url}/${productId}`
      );

      const data = await res.json();

      console.log("reviews response:", data);

      if (data.success) {
        setReviews(data.data || []);
      } else {
        setReviews([]);
      }

    } catch (error) {
      console.log("Review fetch error:", error);
      setReviews([]);
    } finally {
      setLoading(false); // ALWAYS runs
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);


const approvedReviews = reviews.filter(
  review => review.status === "approved"
);

  // ⭐ Average rating
const avgRating =
  approvedReviews.length > 0
    ? (
        approvedReviews.reduce(
          (sum, r) => sum + Number(r.rating),
          0
        ) / approvedReviews.length
      ).toFixed(1)
    : 0;
      

  return (
    <div className="mt-10">

      <h2 className="text-xl font-semibold mb-4">
        Ratings & Reviews
      </h2>

      {/* LOADING */}
      {loading && (
        <p className="text-gray-500">Loading reviews...</p>
      )}

      {/* EMPTY STATE */}
      {!loading && approvedReviews.length === 0 && (
        <p className="text-gray-500">No reviews yet.</p>
      )}

      {/* CONTENT */}
      {!loading && reviews.length > 0 && (
        <>
          {/* SUMMARY */}
          <div className="mb-6 flex items-center gap-4">
            <span className="text-3xl font-bold">
              ⭐ {avgRating}
            </span>
            <span className="text-gray-500">
              ({approvedReviews.length} reviews)
            </span>
          </div>

          {/* REVIEW LIST */}
          <div className="space-y-4">
            {approvedReviews.map((review) => (
              <div
                key={review._id}
                className="border rounded-xl p-4 bg-white shadow-sm"
              >
                <div className="flex justify-between mb-2">

                  <p className="font-semibold">
                    {review.userId?.name || "User"}
                  </p>

                  <span>
                    {"⭐".repeat(review.rating)}
                  </span>

                </div>

                {review.comment && (
                  <p className="text-gray-700">
                    {review.comment}
                  </p>
                )}

                <p className="text-xs text-gray-400 mt-2">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProductReviews;