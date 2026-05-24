import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import { toast } from "react-toastify";

const ActiveDeliveries = () => {

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchActiveDeliveries = async () => {

    try {

      setLoading(true)

      const response = await fetch(
        SummaryApi.getActiveDeliveries.url,
        {
          method: SummaryApi.getActiveDeliveries.method,
          credentials: "include"
        }
      )

      const dataResponse = await response.json()

      if (dataResponse.success) {
        setOrders(dataResponse.data || [])
      }

    } catch (error) {
      toast.error("Failed to fetch active deliveries")
      console.log(error)
    } finally {
      setLoading(false)
    }

  }

  useEffect(() => {
    fetchActiveDeliveries()
  }, [])

  const formatAddress = (address) => {

    if (!address) return "No Address"

    return (
      address.address ||
      `${address.street || ""} ${address.city || ""} ${address.state || ""}`
    )

  }

  const getStatusColor = (status) => {

    switch (status) {

      case "picked_up":
        return "bg-yellow-100 text-yellow-700"

      case "out_for_delivery":
        return "bg-purple-100 text-purple-700"

      default:
        return "bg-gray-100 text-gray-600"

    }

  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-semibold text-gray-700 mb-6">
        Active Deliveries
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
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>

            {loading && (
              <tr>
                <td colSpan="7" className="p-6 text-center">
                  Loading deliveries...
                </td>
              </tr>
            )}

            {!loading && orders.length === 0 && (
              <tr>
                <td colSpan="7" className="p-6 text-center text-gray-500">
                  No active deliveries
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
                  {order.paymentMethod}
                </td>

                <td className="p-3">

                  <span className={`px-3 py-1 rounded-full text-xs capitalize ${getStatusColor(order.deliveryStatus)}`}>
                    {order.deliveryStatus.replace("_"," ")}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default ActiveDeliveries