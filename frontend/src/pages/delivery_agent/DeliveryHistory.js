import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import { toast } from "react-toastify";

const DeliveryHistory = () => {

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchDeliveryHistory = async () => {

    try {

      setLoading(true)

      const response = await fetch(
        SummaryApi.getDeliveryHistory.url,
        {
          method: SummaryApi.getDeliveryHistory.method,
          credentials: "include"
        }
      )

      const dataResponse = await response.json()

      if (dataResponse.success) {
        setOrders(dataResponse.data || [])
      }

    } catch (error) {
      console.log(error)
      toast.error("Failed to fetch delivery history")
    } finally {
      setLoading(false)
    }

  }

  useEffect(() => {
    fetchDeliveryHistory()
  }, [])

  const formatAddress = (address) => {

    if (!address) return "No address"

    return (
      address.address ||
      `${address.street || ""} ${address.city || ""} ${address.state || ""}`
    )

  }

  const getStatusColor = (status) => {

    switch (status) {

      case "delivered":
        return "bg-green-100 text-green-700"

      case "pickup_failed":
        return "bg-red-100 text-red-700"

      case "delivery_failed":
        return "bg-red-200 text-red-800"

      case "returned":
        return "bg-gray-200 text-gray-700"

      default:
        return "bg-gray-100 text-gray-600"

    }

  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-semibold text-gray-700 mb-6">
        Delivery History
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead>
            <tr className="border-b text-gray-600 text-sm">
              <th className="p-3">Order</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Address</th>
              <th className="p-3">Items</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Delivery Status</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>

            {loading && (
              <tr>
                <td colSpan="8" className="p-6 text-center">
                  Loading history...
                </td>
              </tr>
            )}

            {!loading && orders.length === 0 && (
              <tr>
                <td colSpan="8" className="p-6 text-center text-gray-500">
                  No delivery history available
                </td>
              </tr>
            )}

            {!loading && orders.map((order) => (

              <tr key={order._id} className="border-b hover:bg-gray-50">

                <td className="p-3 font-medium">
                  #{order._id.slice(-6)}
                </td>

                <td className="p-3">
                  {order.userId?.name}
                </td>

                <td className="p-3">
                  {formatAddress(order.addressId)}
                </td>

                <td className="p-3">
                  {order.products?.length || 0} items
                </td>

                <td className="p-3">
                  ₹{order.totalAmount}
                </td>

                <td className="p-3">
                  {order.paymentMethod} <br/>
                  <span className="text-xs text-gray-500 capitalize">
                    ({order.paymentStatus})
                  </span>
                </td>

                <td className="p-3">

                  <span className={`px-3 py-1 rounded-full text-xs capitalize ${getStatusColor(order.deliveryStatus)}`}>
                    {order.deliveryStatus.replace("_"," ")}
                  </span>

                </td>

                <td className="p-3 text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default DeliveryHistory