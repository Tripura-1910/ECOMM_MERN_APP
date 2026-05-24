import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaCreditCard, FaLock } from "react-icons/fa";
import { SiVisa, SiMastercard } from "react-icons/si";
import SummaryApi from "../common";
import Context from "../context";

const CardPaymentPage = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const { addressId, amount } = location.state || {};

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const context = useContext(Context)

  if (!addressId) {
    navigate("/");
    return null;
  }

  // ================= FORMAT CARD NUMBER =================
  const formatCardNumber = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim()
      .slice(0, 19);
  };

  // ================= LUHN VALIDATION =================
  const validateCardNumber = (number) => {
    const clean = number.replace(/\s/g, "");
    if (!/^\d{16}$/.test(clean)) return false;

    let sum = 0;
    let shouldDouble = false;

    for (let i = clean.length - 1; i >= 0; i--) {
      let digit = parseInt(clean[i]);

      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }

      sum += digit;
      shouldDouble = !shouldDouble;
    }

    return sum % 10 === 0;
  };

  const validateExpiry = (value) => {
    if (!/^\d{2}\/\d{2}$/.test(value)) return false;

    const [month, year] = value.split("/").map(Number);
    if (month < 1 || month > 12) return false;

    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;

    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;

    return true;
  };

  const handlePayment = async () => {

    if (!name) return toast.error("Enter card holder name");
    if (!validateCardNumber(cardNumber)) return toast.error("Invalid card number");
    if (!validateExpiry(expiry)) return toast.error("Invalid expiry date");
    if (!/^\d{3}$/.test(cvv)) return toast.error("Invalid CVV");

    try {
      setLoading(true);

      const res = await fetch(SummaryApi.createOrder.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          addressId,
          paymentMethod: "ONLINE",
          paymentStatus: "paid"
        })
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Payment Successful ✅");
        navigate("/user-orders");
        context.fetchUserAddToCart()
        context.fetchUserOrderCount()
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
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6 flex justify-center items-center">

      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8">

        {/* ================= LEFT INVOICE ================= */}
        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">

          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <FaCreditCard />
            Payment Summary
          </h2>

          <div className="space-y-3 text-gray-700">

            <div className="flex justify-between">
              <span>Payment Method</span>
              <span>Debit / Credit Card</span>
            </div>

            <div className="flex justify-between text-lg font-semibold">
              <span>Total Amount</span>
              <span>₹{amount}</span>
            </div>

          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 pt-4 border-t">
            <FaLock />
            Secure SSL Encrypted Payment
          </div>

        </div>

        {/* ================= RIGHT CARD FORM ================= */}
        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">

          <h2 className="text-2xl font-semibold">
            Enter Card Details
          </h2>

          {/* Card Icons */}
          <div className="flex gap-4 text-3xl text-gray-600">
            <SiVisa />
            <SiMastercard />
          </div>

          <div className="space-y-4">

            <input
              type="text"
              placeholder="Card Holder Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(formatCardNumber(e.target.value))
              }
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="MM/YY"
                maxLength={5}
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="password"
                placeholder="CVV"
                maxLength={3}
                value={cvv}
                onChange={(e) =>
                  setCvv(e.target.value.replace(/\D/g, ""))
                }
                className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              {loading ? "Processing..." : `Pay ₹${amount}`}
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default CardPaymentPage;