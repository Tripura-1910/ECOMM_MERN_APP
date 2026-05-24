import React, { useContext, useEffect, useState } from "react";
import SummaryApi from "../common";
import orderStatusStyle from "../helpers/orderStatusColors";
import { toast } from "react-toastify";
import Context from "../context";

const UserOrders = () => {

  const [orders, setOrders] = useState([]);
  const context = useContext(Context);
  const [loading, setLoading] = useState(false);

  const [reviewTarget, setReviewTarget] = useState(null);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: "",
  });

  const [complaintTarget, setComplaintTarget] = useState(null);
  const [complaintText, setComplaintText] = useState("");

  /* ================= FETCH ORDERS ================= */
  const fetchOrders = async () => {
    setLoading(true);

    const res = await fetch(SummaryApi.getUserOrder.url, {
      credentials: "include",
    });

    const data = await res.json();

    if (data.success) {
      setOrders(data.data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  /* ================= SUBMIT REVIEW ================= */
  const submitReview = async () => {

    if (!reviewTarget) return;

    if (!reviewData.comment.trim()) {
      toast.error("Please write a review");
      return;
    }

    try {
      const res = await fetch(SummaryApi.addNewReview.url, {
        method: SummaryApi.addNewReview.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          orderId: reviewTarget.orderId,
          productId: reviewTarget.productId,
          rating: Number(reviewData.rating),
          comment: reviewData.comment,
        }),
      });

      const data = await res.json();
      toast(data.message);

      if (data.success) {
        setReviewTarget(null);
        setReviewData({ rating: 5, comment: "" });
      }

    } catch (err) {
      console.log(err);
    }
  };

  /* ================= SUBMIT COMPLAINT ================= */
  const submitComplaint = async () => {

    if (!complaintTarget) return;

    if (!complaintText.trim()) {
      toast.error("Please describe your complaint");
      return;
    }

    try {
      const res = await fetch(SummaryApi.addComplaintsUser.url, {
        method: SummaryApi.addComplaintsUser.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          orderId: complaintTarget.orderId,
          productId: complaintTarget.productId,
          message: complaintText,
        }),
      });

      const data = await res.json();
      toast(data.message);

      if (data.success) {
        setComplaintTarget(null);
        setComplaintText("");
      }

    } catch (err) {
      console.log(err);
    }
  };

  /* ================= CANCEL ORDER ================= */
  const cancelOrder = async (orderId) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    const res = await fetch(SummaryApi.cancelUserOrder.url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ orderId }),
    });

    const data = await res.json();
    toast(data.message);

    fetchOrders();
    context.fetchUserOrderCount();
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="w-full max-w-5xl space-y-6">

        <h1 className="text-2xl font-semibold bg-black p-2 rounded-2xl text-center text-white">
          My Orders
        </h1>

        {orders.map((order) => (

          <div key={order._id} className="bg-white rounded-2xl shadow p-6">

            {/* ORDER HEADER */}
            <div className="flex justify-between mb-4">
              <div>
                <p className="font-semibold">
                  Order ID: {order._id}
                </p>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Order Status</span>

                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${orderStatusStyle(order.orderStatus)}`}
                  >
                    {order.orderStatus}
                  </span>
                 
                
                </div>
                <div className="flex items-center gap-2 mt-2">
                   <span className="text-sm text-gray-500">Delivery Status</span>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${orderStatusStyle(order.orderStatus)}`}
                  >
                    {order.deliveryStatus}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-2">
                   <span className="text-sm text-gray-500">Payment Status</span>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${orderStatusStyle(order.paymentStatus)}`}
                  >
                    {order.paymentStatus}
                  </span>
                </div>
                 
              </div>

              <p className="font-bold text-lg">
                ₹{order.totalAmount}
              </p>
            </div>

            {/* PRODUCTS */}
            <div className="space-y-4 border-t pt-4">

              {order.products.map((item, index) => (

                <div key={index} className="border-b pb-3">

                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium">{item.productName}</p>
                      <span className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </span>
                    </div>

                    <div className="text-right grid gap-2">
                      <p>₹{item.totalPrice}</p>

                      {order.deliveryStatus === "delivered" && (
                        <>
                          <button
                            onClick={() =>
                              setReviewTarget({
                                orderId: order._id,
                                productId: item.productId,
                              })
                            }
                            className="bg-amber-500 text-white px-3 py-1 rounded-lg text-sm"
                          >
                            Add Review
                          </button>

                          <button
                            onClick={() =>
                              setComplaintTarget({
                                orderId: order._id,
                                productId: item.productId,
                              })
                            }
                            className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                          >
                            Complaint
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* ADDRESS */}
            <div className="mt-4 text-sm text-gray-600 border-t pt-4">
              <p className="font-semibold">Delivery Address</p>
              <p>{order.addressId?.fullName}</p>
              <p>{order.addressId?.address}</p>
              <p>
                {order.addressId?.city},{" "}
                {order.addressId?.state} -{" "}
                {order.addressId?.pincode}
              </p>
            </div>

            {/* CANCEL BUTTON */}
            {order.orderStatus !== "cancelled" &&
              order.orderStatus !== "shipped" &&
              order.orderStatus !== "delivered" && (
                <button
                  onClick={() => cancelOrder(order._id)}
                  className="mt-5 bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                >
                  Cancel Order
                </button>
              )}

          </div>
        ))}
      </div>

      {/* ================= REVIEW MODAL ================= */}
      {reviewTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 space-y-4 shadow-xl">

            <h2 className="text-lg font-semibold text-amber-600">
              Add Review
            </h2>

            <select
              value={reviewData.rating}
              onChange={(e) =>
                setReviewData({
                  ...reviewData,
                  rating: e.target.value,
                })
              }
              className="w-full border rounded-lg p-2"
            >
              {[5, 4, 3, 2, 1].map((star) => (
                <option key={star} value={star}>
                  {star} Star
                </option>
              ))}
            </select>

            <textarea
              rows="4"
              value={reviewData.comment}
              onChange={(e) =>
                setReviewData({
                  ...reviewData,
                  comment: e.target.value,
                })
              }
              className="w-full border rounded-lg p-3"
              placeholder="Write your review..."
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setReviewTarget(null)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={submitReview}
                className="bg-amber-500 text-white px-4 py-2 rounded-lg"
              >
                Submit
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= COMPLAINT MODAL ================= */}
      {complaintTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 space-y-4 shadow-xl">

            <h2 className="text-lg font-semibold text-red-600">
              Raise Complaint
            </h2>

            <textarea
              rows="4"
              value={complaintText}
              onChange={(e) => setComplaintText(e.target.value)}
              className="w-full border rounded-lg p-3"
              placeholder="Describe your issue..."
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setComplaintTarget(null)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={submitComplaint}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Submit
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default UserOrders