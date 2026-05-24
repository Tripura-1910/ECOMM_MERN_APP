import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaMobileAlt, FaQrcode } from "react-icons/fa";
import { SiGooglepay, SiPhonepe, SiPaytm } from "react-icons/si";
import SummaryApi from "../common";
import Context from "../context";

const UpiPaymentPage = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const { addressId, amount } = location.state || {};

  const [upiId, setUpiId] = useState("");
  const [selectedApp, setSelectedApp] = useState(null);
  const [loading, setLoading] = useState(false);
  const context = useContext(Context)

  if (!addressId) {
    navigate("/");
    return null;
  }

  // ================= VALIDATE UPI =================
  const validateUPI = (id) => {
    return /^[\w.-]+@[\w]+$/.test(id);
  };

  const handlePayment = async () => {

    if (!validateUPI(upiId)) {
      return toast.error("Enter valid UPI ID (example@upi)");
    }

    try {
      setLoading(true);

      const res = await fetch(SummaryApi.createOrder.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          addressId,
          paymentMethod: "UPI",
          paymentStatus: "paid"
        })
      });

      const data = await res.json();

      if (data.success) {
        toast.success("UPI Payment Successful ✅");
        navigate("/user-orders");
        context.fetchUserOrderCount() 
        context.fetchUserAddToCart()
      } else {
        toast.error(data.message);
      }

    } catch (err) {
      toast.error("Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center p-6">

      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8">

        {/* ================= LEFT QR / SUMMARY ================= */}
        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">

          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <FaQrcode />
            Scan & Pay
          </h2>

          <div className="bg-gray-100 rounded-2xl p-6 flex items-center justify-center">
            <div className="w-40 h-40 bg-white shadow-inner flex items-center justify-center rounded-xl">
              <span className="text-gray-400 text-sm">
                Demo QR Code
              </span>
            </div>
          </div>

          <div className="text-center text-gray-600">
            <p className="text-lg font-semibold">₹{amount}</p>
            <p className="text-sm">Secure UPI Payment</p>
          </div>

        </div>

        {/* ================= RIGHT PAYMENT FORM ================= */}
        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">

          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <FaMobileAlt />
            Pay via UPI
          </h2>

          {/* App Selection */}
          <div className="flex gap-4 justify-center text-3xl">

            <button
              onClick={() => setSelectedApp("gpay")}
              className={`p-3 rounded-xl transition 
                ${selectedApp === "gpay" ? "bg-blue-100 scale-110" : "hover:scale-105"}`}
            >
              <SiGooglepay />
            </button>

            <button
              onClick={() => setSelectedApp("phonepe")}
              className={`p-3 rounded-xl transition 
                ${selectedApp === "phonepe" ? "bg-purple-100 scale-110" : "hover:scale-105"}`}
            >
              <SiPhonepe />
            </button>

            <button
              onClick={() => setSelectedApp("paytm")}
              className={`p-3 rounded-xl transition 
                ${selectedApp === "paytm" ? "bg-blue-200 scale-110" : "hover:scale-105"}`}
            >
              <SiPaytm />
            </button>

          </div>

          {/* UPI Input */}
          <input
            type="text"
            placeholder="Enter UPI ID (example@upi)"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            {loading ? "Processing..." : `Pay ₹${amount}`}
          </button>

        </div>

      </div>
    </div>
  );
};

export default UpiPaymentPage