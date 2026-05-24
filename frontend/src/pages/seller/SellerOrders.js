import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import displayINRCurrency from "../../helpers/displayCurrency";
import { toast } from "react-toastify";
import { X } from "lucide-react";

const statusColors = {
  processing: "bg-yellow-100 text-yellow-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  placed: "bg-purple-100 text-purple-700"
};

const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        SummaryApi.sellerGetOrders.url,
        { method: "GET", credentials: "include" }
      );

      const data = await response.json();

      if (data.success) {
        setOrders(data.data);
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(
        `${SummaryApi.updateSellerOrderStatus.url}/${orderId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ orderStatus: newStatus })
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Order status updated");
        fetchOrders();
        
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Status update failed");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="p-10 text-center">Loading Orders...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">

      <h1 className="text-3xl font-bold mb-8">Seller Orders</h1>

      {/* ORDER GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map(order => (
          <div
            key={order.orderId}
            onClick={() => setSelectedOrder(order)}
            className="cursor-pointer bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-white/40"
          >
            <div className="flex justify-between">
              <p className="font-semibold text-sm">
                #{order.orderId.slice(-6)}
              </p>
              <span
                className={`px-2 py-1 text-xs rounded-full ${statusColors[order.orderStatus]}`}
              >
                {order.orderStatus}
              </span>
            </div>

            <p className="text-sm mt-3">
              {order.customer?.name}
            </p>

            <p className="font-bold mt-4">
              {displayINRCurrency(order.totalAmount)}
            </p>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          ></div>

          {/* MODAL BOX */}
          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl w-[95%] max-w-4xl max-h-[90vh] overflow-y-auto p-8 border border-white/50">

            {/* CLOSE ICON */}
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-200 transition"
            >
              <X size={22} />
            </button>

            {/* HEADER */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold">
                Order #{selectedOrder.orderId}
              </h2>
              <p className="text-gray-500 text-sm">
                {new Date(selectedOrder.createdAt).toLocaleString()}
              </p>
            </div>

            {/* STATUS + UPDATE */}
            <div className="flex justify-between items-center mb-6">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[selectedOrder.orderStatus]}`}
              >
                {selectedOrder.orderStatus}
              </span>

              <select
                value={selectedOrder.orderStatus}
                onChange={(e) =>
                  updateStatus(selectedOrder.orderId, e.target.value)
                }
                className="border rounded-lg p-2 bg-white"
              >
                <option value="processing">Processing</option>
                <option value="placed">Placed</option>
                <option value="shipped">Shipped</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {/* CUSTOMER */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Customer</h3>
              <p>{selectedOrder.customer?.name}</p>
              <p className="text-sm text-gray-500">
                {selectedOrder.customer?.email}
              </p>
            </div>

            {/* ADDRESS */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Shipping Address</h3>
              <p>{selectedOrder.address?.fullName}</p>
              <p>{selectedOrder.address?.phoneNumber}</p>
              <p>{selectedOrder.address?.address}</p>
              <p>
                {selectedOrder.address?.city},{" "}
                {selectedOrder.address?.state} -{" "}
                {selectedOrder.address?.pincode}
              </p>
            </div>

            {/* PRODUCTS */}
            <div>
              <h3 className="font-semibold mb-4">Products</h3>

              {selectedOrder.products.map(item => (
                <div
                  key={item._id}
                  className="flex justify-between items-center border-b py-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.productId?.productImage[0]}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium">
                        {item.productId?.productName}
                      </p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>

                  <p className="font-semibold">
                    {displayINRCurrency(
                      item.price * item.quantity
                    )}
                  </p>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="mt-6 text-right text-xl font-bold">
              Total: {displayINRCurrency(selectedOrder.totalAmount)}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default SellerOrders