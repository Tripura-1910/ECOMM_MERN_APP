import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import { toast } from "react-toastify";
import { IoClose } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

const statusColors = {
  approved: "bg-green-100 text-green-700",
  open: "bg-yellow-100 text-yellow-700",
  flagged: "bg-orange-100 text-orange-700",
  resolved: "bg-blue-100 text-blue-700",
  rejected: "bg-red-100 text-red-700"
};

const SellerReviews = () => {

  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);

  const fetchReviews = async () => {
    try {
      const res = await fetch(
        SummaryApi.fetchSellerReviews.url,
        { credentials: "include" }
      );

      const data = await res.json();

      if (data.success) {
        setReviews(data.data);
      } else {
        toast.error(data.message);
      }

    } catch (err) {
      toast.error("Failed to fetch reviews");
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  /* ================= CALCULATIONS ================= */

  const totalReviews = reviews.length;

  const averageRating =
    totalReviews === 0
      ? 0
      : (
          reviews.reduce((acc, item) => acc + item.rating, 0) /
          totalReviews
        ).toFixed(1);

  const ratingBreakdown = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length
  }));

  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">

      <h1 className="text-3xl font-bold mb-8">Product Reviews</h1>

      {/* ================= SUMMARY ================= */}
      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl mb-8 border border-white/40">

        <div className="flex flex-col md:flex-row gap-8">

          {/* AVG RATING */}
          <div className="flex flex-col items-center justify-center w-full md:w-1/3">
            <div className="text-5xl font-bold text-indigo-600">
              {averageRating}
            </div>
            <div className="flex mt-2">
              {[1,2,3,4,5].map(i => (
                <FaStar
                  key={i}
                  className={`text-xl ${
                    i <= Math.round(averageRating)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              {totalReviews} Reviews
            </p>
          </div>

          {/* DISTRIBUTION */}
          <div className="flex-1 space-y-3">
            {ratingBreakdown.map(item => (
              <div key={item.star} className="flex items-center gap-4">
                <span className="w-8 text-sm">{item.star}★</span>

                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-indigo-500 h-3 rounded-full transition-all"
                    style={{
                      width: totalReviews
                        ? `${(item.count / totalReviews) * 100}%`
                        : "0%"
                    }}
                  />
                </div>

                <span className="w-6 text-sm text-gray-600">
                  {item.count}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ================= REVIEW GRID ================= */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {reviews.map(review => (

          <div
            key={review._id}
            onClick={() => setSelectedReview(review)}
            className="cursor-pointer bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-white/40"
          >

            <div className="flex justify-between items-center">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <FaStar
                    key={i}
                    className={`text-sm ${
                      i <= review.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              <span
                className={`px-2 py-1 text-xs rounded-full uppercase ${statusColors[review.status]}`}
              >
                {review.status}
              </span>
            </div>

            <p className="mt-3 text-sm line-clamp-3">
              {review.comment || "No comment"}
            </p>

            <div className="flex items-center gap-3 mt-4">
              <img
                src={review.productId?.productImage?.[0]}
                alt=""
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div>
                <p className="text-sm font-medium">
                  {review.productId?.productName}
                </p>
                <p className="text-xs text-gray-500">
                  {review.userId?.name}
                </p>
              </div>
            </div>

          </div>
        ))}

      </div>

      {/* ================= MODAL ================= */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedReview(null)}
          ></div>

          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl w-[95%] max-w-2xl p-8 border border-white/50">

            <button
              onClick={() => setSelectedReview(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-200 transition"
            >
              <IoClose size={22} />
            </button>

            <h2 className="text-xl font-bold mb-4">
              {selectedReview.productId?.productName}
            </h2>

            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map(i => (
                <FaStar
                  key={i}
                  className={`${
                    i <= selectedReview.rating
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            <p className="mb-6">
              {selectedReview.comment}
            </p>

            <div className="text-sm text-gray-500">
              Reviewed by {selectedReview.userId?.name}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default SellerReviews