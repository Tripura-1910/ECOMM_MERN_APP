import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import { toast } from "react-toastify";

const AssignDeliveryAgent = () => {

  const [orders, setOrders] = useState([]);
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState({});

  useEffect(() => {
    fetchOrders();
    fetchAgents();
  }, []);

  const fetchOrders = async () => {
    try {

      const response = await fetch(SummaryApi.ordersWithoutAgent.url, {
        method: SummaryApi.ordersWithoutAgent.method,
        credentials: "include"
      });

      const dataResponse = await response.json();

      if (dataResponse.success) {
        setOrders(dataResponse.data);
      }

    } catch (err) {
      console.log(err);
    }
  };

  const fetchAgents = async () => {
    try {

      const response = await fetch(SummaryApi.getDeliveryAgents.url, {
        method: SummaryApi.getDeliveryAgents.method,
        credentials: "include"
      });

      const dataResponse = await response.json();

      if (dataResponse.success) {
        setAgents(dataResponse.data);
      }

    } catch (err) {
      console.log(err);
    }
  };

  const assignAgent = async (orderId) => {

    try {

      if (!selectedAgent[orderId]) {
        alert("Please select delivery agent");
        return;
      }

      const response = await fetch(
        `${SummaryApi.assignDeliveryAgent.url}/${orderId}`,
        {
          method: SummaryApi.assignDeliveryAgent.method,
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            deliveryAgentId: selectedAgent[orderId]
          })
        }
      );

      const dataResponse = await response.json();

      if (dataResponse.success) {
        toast.success("Delivery agent assigned successfully");
        fetchOrders();
      }

    } catch (err) {
      console.log(err);
    }

  };

  return (
  <div className="p-8 bg-gray-100 min-h-screen">

    <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-6">

      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Assign Delivery Agents
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead className="bg-gray-50 text-gray-600 text-sm uppercase">

            <tr>
              <th className="p-4 text-left">Order</th>
              <th className="p-4 text-left">Customer</th>
              <th className="p-4 text-left">Address</th>
              <th className="p-4 text-left">Delivery Status</th>
              <th className="p-4 text-left">Select Agent</th>
              <th className="p-4 text-left">Assigned Agent</th>
              <th className="p-4 text-left">Action</th>
            </tr>

          </thead>

          <tbody>

            {orders.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="text-center p-10 text-gray-500 text-lg"
                >
                  No orders available for assignment
                </td>
              </tr>
            )}

            {orders.map((order) => (
              <tr
                key={order._id}
                className="border-b hover:bg-gray-50 transition"
              >

                {/* Order ID */}
                <td className="p-4 font-semibold text-gray-800">
                  #{order._id.slice(-6)}
                </td>

                {/* Customer */}
                <td className="p-4 text-gray-700">
                  {order.userId?.name}
                </td>

                {/* Address */}
                <td className="p-4 text-gray-600">
                  {order.addressId?.address}
                </td>

                {/* Delivery Status */}
                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                    ${
                      order.deliveryStatus === "assigned"
                        ? "bg-blue-100 text-blue-700"
                        : order.deliveryStatus === "out_for_delivery"
                        ? "bg-yellow-100 text-yellow-700"
                        : order.deliveryStatus === "delivered"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {order.deliveryStatus || "Not Assigned"}
                  </span>

                </td>

                {/* Select Agent */}
                <td className="p-4">

                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                    value={selectedAgent[order._id] || ""}
                    onChange={(e) =>
                      setSelectedAgent({
                        ...selectedAgent,
                        [order._id]: e.target.value
                      })
                    }
                  >

                    <option value="">Select Agent</option>

                    {agents.map((agent) => (
                      <option key={agent._id} value={agent._id}>
                        {agent.name}
                      </option>
                    ))}

                  </select>

                </td>

                {/* Assigned Agent */}
                <td className="p-4">

                  {order?.deliveryAgentId ? (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {order.deliveryAgentId.name}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">
                      Not Assigned
                    </span>
                  )}

                </td>

                {/* Assign Button */}
                <td className="p-4">

                  <button
                    onClick={() => assignAgent(order._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg shadow transition"
                  >
                    Assign
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>

  </div>
)
};

export default AssignDeliveryAgent