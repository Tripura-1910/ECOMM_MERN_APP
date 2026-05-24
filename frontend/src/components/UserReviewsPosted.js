import React, { useEffect, useState } from "react";
import SummaryApi from "../common";

const statusStyle = (status) => {
  switch (status) {
    case "approved":
      return "bg-green-100 text-green-700";
    case "rejected":
      return "bg-red-100 text-red-700";
    case "flagged":
      return "bg-orange-100 text-orange-700";
    default:
      return "bg-yellow-100 text-yellow-700";
  }
};

// ⭐ Star Renderer
const StarRating = ({ rating }) => {
  return (
    <div className="flex gap-1 text-yellow-500">
      {[1,2,3,4,5].map((star) => (
        <span key={star}>
          {star <= rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
};

const UserReviews = () => {

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH REVIEWS =================
  const fetchReviews = async () => {
    try {
      const res = await fetch(
        SummaryApi.fetchUserReviewsUser.url,
        { credentials: "include" }
      );

      const data = await res.json();

      if (data.success) {
        setReviews(data.data);
      }

    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="w-full max-w-5xl space-y-6">

        <h1 className="text-2xl font-semibold bg-black text-white text-center p-3 rounded-2xl">
          My Reviews
        </h1>

        {/* LOADING */}
        {loading && (
          <div className="text-center py-10 text-gray-500">
            Loading reviews...
          </div>
        )}

        {/* EMPTY */}
        {!loading && reviews.length === 0 && (
          <div className="bg-white rounded-2xl shadow p-10 text-center text-gray-500">
            You haven't written any reviews yet.
          </div>
        )}

        {/* REVIEW LIST */}
        {reviews.map((review) => (

          <div
            key={review._id}
            className="bg-white rounded-2xl shadow p-6 space-y-4 hover:shadow-lg transition"
          >

            {/* HEADER */}
            <div className="flex justify-between items-center">

              <div>
                <p className="font-semibold">
                  Order ID: {review.orderId?._id}
                </p>

                <span
                  className={`px-3 py-1 text-xs rounded-full font-semibold capitalize ${statusStyle(review.status)}`}
                >
                  {review.status}
                </span>
              </div>

              <p className="text-sm text-gray-500">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* PRODUCT */}
            <div className="flex gap-4 items-center border-t pt-4">

              

              <div className="flex-1">
                <p className="font-medium">
                  {review.productId?.productName}
                </p>

                <p className="text-sm text-gray-500">
                  ₹{review.productId?.sellingPrice}
                </p>

                <StarRating rating={review.rating} />
              </div>

            </div>

            {/* REVIEW MESSAGE */}
            {review.comment && (
              <div className="bg-gray-50 border rounded-xl p-4">
                <p className="text-sm font-semibold mb-1 text-gray-600">
                  Your Review
                </p>

                <p className="text-gray-700 text-sm">
                  {review.comment}
                </p>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
};

export default UserReviews