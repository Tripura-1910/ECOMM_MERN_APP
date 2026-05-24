import { useEffect, useState } from "react";
import SummaryApi from "../../common";
import { toast } from "react-toastify";
import { MdDelete } from "react-icons/md";
import { FaRegEye } from "react-icons/fa";


const OrdersManagement = () => {

  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await fetch(SummaryApi.getAdminOrders.url, {
        method: SummaryApi.getAdminOrders.method,
        credentials: "include",
      });

      const data = await res.json();

      if (data.success) {
        setOrders(data.data);
      }

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    fetchOrders()
  }, []);

  // ================= STATUS STYLE =================
  const getStatusStyle = (status) => {
    switch (status) {
      case "placed":
        return "bg-blue-100 text-blue-700";
      case "processing":
        return "bg-yellow-100 text-yellow-700";
      case "shipped":
        return "bg-purple-100 text-purple-700";
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      case "finished":
        return "bg-green-100 text-green-800"  
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // ================= UPDATE STATUS =================
  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(
        SummaryApi.updateOrderStatusAdmin.url,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            orderId,
            orderStatus: newStatus,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success("Order updated");
        fetchOrders();
        setSelectedOrder(null);
      } else {
        toast(data.message);
      }

    } catch (err) {
      console.log(err);
    }
  }  


// ================= DELETE ORDER =================
const deleteOrder = async (orderId) => {

  const confirmDelete = window.confirm("Are you sure you want to delete this order?");
  if(!confirmDelete) return;

  try {

    const response = await fetch(
      `${SummaryApi.deleteOrder.url}/${orderId}`,
      {
        method: SummaryApi.deleteOrder.method,
        credentials: "include"
      }
    );

    const data = await response.json();

    if (data.success) {

      toast.success(data.message || "Order deleted successfully");

      // Remove order from state instantly
      setOrders(prev => prev.filter(order => order._id !== orderId));

    } else {

      toast.error(data.message || "Failed to delete order");

    }

  } catch (err) {

    console.log(err);
    toast.error("Failed to delete order");

  }

};

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-2xl font-semibold mb-6">
          Orders Management
        </h1>

        {/* ================= TABLE ================= */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="p-4">Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Order Status</th>
                <th>Delivery Status</th>
                <th>Action</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {orders.map(order => (
                <tr key={order._id} className="border-t hover:bg-slate-50">

                  <td className="p-4 font-medium">
                    {order._id.slice(-6)}
                  </td>

                  <td>{order?.userId?.name}</td>

                  <td>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td className="font-semibold">
                    ₹{order.totalAmount}
                  </td>

                  <td>{order.paymentMethod}</td>

                  <td>
                    <span
                      className={`px-3 py-2 rounded-full text-xs font-semibold capitalize ${getStatusStyle(order.orderStatus)}`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>

                   <td>
                    <span
                      className={`px-3 py-2 rounded-full text-xs font-semibold capitalize ${getStatusStyle(order.deliveryStatus)}`}
                    >
                      {order.deliveryStatus}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="text-xl hover:underline p-2 hover:bg-green-600 hover:text-white text-blue-600 rounded-full"
                    >
                      <FaRegEye/>
                    </button>
                  </td>

                  <td
                    className="text-red-600 text-xl p-4 hover:bg-red-600 hover:text-white rounded cursor-pointer"
                    onClick={(e)=>{
                      e.stopPropagation();
                      deleteOrder(order._id)
                    }}
                  >
                    <MdDelete/>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {loading && (
            <p className="p-6 text-center">Loading orders...</p>
          )}

        </div>
      </div>

      {/* ================= ORDER DETAILS DRAWER ================= */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex justify-end z-50">

          <div className="w-full max-w-md bg-white h-full shadow-xl p-6 overflow-y-auto">

            <div className="flex justify-between mb-4">
              <h2 className="text-lg font-semibold">
                Order Details
              </h2>

              <button onClick={() => setSelectedOrder(null)}>✕</button>
            </div>

            {/* CUSTOMER */}
            <div className="mb-7">
              <p className="font-medium">{selectedOrder?.userId?.name}</p>
              <p className="text-sm text-gray-500">{selectedOrder?.addressId?.address}</p>
              <p className="text-sm text-gray-500">{selectedOrder?.addressId?.phoneNumber}</p>
              <p className="text-sm text-gray-500">{selectedOrder?.addressId?.city}</p>
              <p className="text-sm text-gray-500">{selectedOrder?.addressId?.state}</p>
              <p className="text-sm text-gray-500">{selectedOrder?.addressId?.pincode}</p>
            </div>

            {/* PRODUCTS */}
            <div className="space-y-3 border-t pt-4">
              {selectedOrder.products.map((p, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <p>{p.productName}</p>
                    <span className="text-xs text-gray-500">
                      Qty: {p.quantity}
                    </span>
                  </div>
                  <p>₹{p.totalPrice}</p>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="border-t mt-4 pt-4 font-semibold">
              Total: ₹{selectedOrder.totalAmount}
            </div>

            {/* STATUS ACTIONS */}
            <div className="mt-6 space-y-2">

              <button
                onClick={() =>
                  updateStatus(selectedOrder._id, "placed")
                }
                className="w-full bg-yellow-500 text-white py-2 rounded-lg"
              >
                Mark Placed
              </button>

              <button
                onClick={() =>
                  updateStatus(selectedOrder._id, "shipped")
                }
                className="w-full bg-purple-600 text-white py-2 rounded-lg"
              >
                Mark Shipped
              </button>

                <button
                onClick={() =>
                  updateStatus(selectedOrder._id, "finished")
                }
                className="w-full bg-green-600 text-white py-2 rounded-lg"
              >
                Mark finished
              </button>

              <button
                onClick={() =>
                  updateStatus(selectedOrder._id, "cancelled")
                }
                className="w-full bg-red-600 text-white py-2 rounded-lg"
              >
                Cancel Order
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersManagement;