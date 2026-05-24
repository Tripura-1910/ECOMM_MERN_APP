import React, { useContext, useEffect, useState } from "react";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Context from "../context";

const OrderConfirmationPage = () => {

  const [cartData, setCartData] = useState([])
  const context = useContext(Context)
  const [addressList, setAddressList] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
 

  const emptyAddress = {
  fullName: "",
  phoneNumber: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
}

const [showAddressForm, setShowAddressForm] = useState(false)
const [addressForm, setAddressForm] = useState(emptyAddress)
const [showPaymentModal, setShowPaymentModal] = useState(false)

const handleAddressChange = (e) => {
  const { name, value } = e.target;
  setAddressForm(prev => ({
    ...prev,
    [name]: value
  }));
}

const handleAddAddress = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch(SummaryApi.AddUserAddress.url, {
      method: SummaryApi.AddUserAddress.method,
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(addressForm),
    });

    const data = await res.json();

    if (data.success) {
      toast.success("Address Added ✅")
      setShowAddressForm(false)
      setAddressForm(emptyAddress)
      fetchAddress() // refresh list
    } else {
      toast(data.message)
    }

  } catch (err) {
    console.log(err);
  }
};

  // ================= FETCH CART =================
  const fetchCart = async () => {
    try {
      setLoading(true);

      const response = await fetch(SummaryApi.cartViewProduct.url, {
        method: SummaryApi.cartViewProduct.method,
        credentials: "include",
        headers: {
          "content-type": "application/json"
        }
      });

      const responseData = await response.json();

      if (responseData.success) {
        setCartData(responseData.data);
      }

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ================= FETCH ADDRESS =================
  const fetchAddress = async () => {
    try {
      const res = await fetch(SummaryApi.getUserAddress.url, {
        credentials: "include"
      });

      const data = await res.json();

      if (data.success) {
        setAddressList(data.data);
      }

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCart();
    fetchAddress();
  }, []);

  // ================= BILL CALCULATION =================
  const subtotal = cartData.reduce((acc, item) => {
    return acc + (item.quantity * item?.productId?.sellingPrice);
  }, 0);

  const delivery = subtotal > 999 ? 0 : 60;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  // ================= PAYMENT =================
const handleCOD = async () => {

  if (!selectedId) {
    toast("Please select address");
    return
  }

  try {
    const res = await fetch(SummaryApi.createOrder.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        addressId: selectedId,
        paymentMethod: "COD",
      }),
    });

    const data = await res.json();

    if (data.success) {
      toast.success("Order Confirmed ✅")
      navigate("/user-orders")
      context.fetchUserAddToCart()
      context.fetchUserOrderCount()

      
    } else {
      toast(data.message);
    }

  } catch (err) {
    console.error(err);
  }
}

const handleOnlinePayment = () => {

  if (!selectedId) {
    toast("Please select address");
    return;
  }

  setShowPaymentModal(true);
}

const handleCardPayment = () => {
  setShowPaymentModal(false);
  navigate("/card-payment", {
    state: {
      addressId: selectedId,
      amount: total
    }
  })
}

const handleUPIPayment = () => {
  setShowPaymentModal(false);
  navigate("/upi-payment", {
    state: {
      addressId: selectedId,
      amount: total
    }
  })
}

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-6">

        {/* ================= ADDRESS SECTION ================= */}
        <div className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-lg p-6">
       <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Select Delivery Address
              </h2>

           <button
            onClick={() => setShowAddressForm(true)}
             className="text-sm bg-black text-white px-3 py-1.5 rounded-lg hover:opacity-90"
             >
              + Add New
             </button>
      </div>

          <div className="space-y-4">
            {addressList.map((addr) => (
              <div
                key={addr._id}
                onClick={() => setSelectedId(addr._id)}
                className={`cursor-pointer border rounded-xl p-4 transition
                ${
                  selectedId === addr._id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <h3 className="font-semibold">{addr.fullName}</h3>

                <p className="text-sm text-blue-600">
                  {addr.phoneNumber}
                </p>

                <p className="text-sm text-gray-700 mt-2">
                  {addr.address}
                </p>

                <p className="text-sm text-gray-600">
                  {addr.city}, {addr.state} - {addr.pincode}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= BILL INVOICE ================= */}
        <div className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-lg p-6 flex flex-col justify-between">

          <div>
            <h2 className="text-xl font-semibold mb-4">
              Order Invoice
            </h2>

            {/* CART ITEMS */}
            <div className="space-y-3">
              {cartData.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between border-b pb-2"
                >
                  <div>
                    <p className="font-medium">
                      {item?.productId?.productName}
                    </p>

                    <span className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </span>
                  </div>

                  <p className="font-medium">
                    ₹{item.quantity * item?.productId?.sellingPrice}
                  </p>
                </div>
              ))}
            </div>

            {/* PRICE SUMMARY */}
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{delivery === 0 ? "Free" : `₹${delivery}`}</span>
              </div>

              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span>₹{tax}</span>
              </div>

              <div className="flex justify-between font-semibold text-lg border-t pt-3 mt-3">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>

          {/* ================= PAYMENT BUTTONS ================= */}
          <div className="mt-6 space-y-3">
            <button
              onClick={handleCOD}
              className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Cash on Delivery
            </button>

            <button
  onClick={handleOnlinePayment}
  className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
>
  Pay Online
</button>
          </div>

        </div>
      </div>
      {/* ================= ADD ADDRESS MODAL ================= */}
{showAddressForm && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm
                  flex items-center justify-center z-50">

    <form
      onSubmit={handleAddAddress}
      className="bg-white rounded-2xl shadow-xl
                 w-full max-w-md p-6 space-y-3"
    >
      <h2 className="text-lg font-semibold">
        Add New Address
      </h2>

      {Object.keys(emptyAddress).map((key) => (
        <input
          key={key}
          name={key}
          value={addressForm[key]}
          onChange={handleAddressChange}
          placeholder={key.replace(/([A-Z])/g, " $1")}
          required
          className="w-full border rounded-lg px-3 py-2
                     focus:outline-none focus:ring-2
                     focus:ring-blue-500"
        />
      ))}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => setShowAddressForm(false)}
          className="px-4 py-2 border rounded-lg"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="bg-black text-white px-5 py-2 rounded-lg"
        >
          Save Address
        </button>
      </div>
    </form>
    
  </div>
)}

{showPaymentModal && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm
                  flex items-center justify-center z-50">

    <div className="bg-white rounded-2xl shadow-xl
                    w-full max-w-md p-6 space-y-4">

      <h2 className="text-lg font-semibold text-center">
        Select Payment Method
      </h2>

      <button
        onClick={handleCardPayment}
        className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
      >
        Debit / Credit Card
      </button>

      <button
        onClick={handleUPIPayment}
        className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
      >
        UPI Payment
      </button>

      <button
        onClick={() => setShowPaymentModal(false)}
        className="w-full border py-2 rounded-xl"
      >
        Cancel
      </button>

    </div>
  </div>
)}
    </div>
  );
};

export default OrderConfirmationPage