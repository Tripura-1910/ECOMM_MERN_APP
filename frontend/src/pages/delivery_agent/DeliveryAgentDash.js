import React, { useEffect, useState } from "react";
import { FaTruck, FaClipboardList, FaCheckCircle, FaUserCircle } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import SummaryApi from "../../common";
import { toast } from "react-toastify";
import { setUserDetails } from "../../store/userSlice";
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import { FaRegCircleUser } from "react-icons/fa6";

const DeliveryDashboard = () => {

  const user = useSelector((state) => state?.user?.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const [assignedOrders, setAssignedOrders] = useState([])
  const [loading, setLoading] = useState(false)

  const [openModal,setOpenModal] = useState(false)
  const [selectedOrder,setSelectedOrder] = useState(null)
  const [deliveryStatus,setDeliveryStatus] = useState("")

  const fetchAssignedOrders = async () => {

    try{

      setLoading(true)

      const response = await fetch(
        SummaryApi.assignedOrdersDeliveryAgent.url,
        {
          method: SummaryApi.assignedOrdersDeliveryAgent.method,
          credentials:"include"
        }
      )

      const dataResponse = await response.json()

      if(dataResponse.success){
        setAssignedOrders(dataResponse.data || [])
      }

    }catch(error){
      console.log(error)
    }finally{
      setLoading(false)
    }

  }

  const updatePaymentStatus = async (orderId) => {
  try {
    const res = await fetch(
      SummaryApi.updatePaymentStatus.url,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          orderId,
          paymentStatus: "paid",
        }),
      }
    );

    const data = await res.json();

    if (data.success) {
      toast.success("Payment marked as paid");
      fetchAssignedOrders()
      setSelectedOrder(null)
    } else {
      toast(data.message);
    }

  } catch (err) {
    console.log(err)
  }
}

  useEffect(()=>{
    fetchAssignedOrders()
  },[])

  const updateDeliveryStatus = async () => {

    try{

      const response = await fetch(
        `${SummaryApi.updateDeliveryStatus.url}/${selectedOrder._id}`,
        {
          method: SummaryApi.updateDeliveryStatus.method,
          headers:{
            "Content-Type":"application/json"
          },
          credentials:"include",
          body:JSON.stringify({deliveryStatus})
        }
      )

      const data = await response.json()

      if(data.success){
        toast.success("Delivery status updated")
        setOpenModal(false)
        fetchAssignedOrders()
      }

    }catch(error){
      console.log(error)
    }

  }

  const handleLogout = async () => {

    const fetchData = await fetch(SummaryApi.logout_user.url,{
      method:SummaryApi.logout_user.method,
      credentials:"include"
    })

    const data = await fetchData.json()

    if(data.success){
      toast.success(data.message)
      dispatch(setUserDetails(null))
      navigate("/")
    }

  }

  const formatAddress = (address)=>{

    if(!address) return "No address"

    return (
      address.address ||
      `${address.street || ""} ${address.city || ""} ${address.state || ""}`
    )

  }

  const getStatusColor = (status)=>{

    switch(status){

      case "assigned":
        return "bg-blue-100 text-blue-700"

      case "picked_up":
        return "bg-yellow-100 text-yellow-700"

      case "out_for_delivery":
        return "bg-purple-100 text-purple-700"

      case "delivered":
        return "bg-green-100 text-green-700"

      case "pickup_failed":
        return "bg-red-100 text-red-700"
        
      case "delivery_failed":  
        return "bg-red-100 text-red-700"

      case "returned":
        return "bg-red-300 text-white"  

      default:
        return "bg-gray-100 text-gray-600"

    }

  }

  // GOOGLE NAVIGATION FUNCTION
  const openGoogleNavigation = (address) => {

    if(!address) return

    const destination = encodeURIComponent(
      ` ${address.city || ""} ${address.state || ""} ${address.pincode || ""}`
    )

    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination}`

    window.open(url,"_blank")
  }

  const isDashboardHome = location.pathname === "/delivery-dashboard"

  const pickedUpOrders = assignedOrders.filter(
    order => order.deliveryStatus === "picked_up"
  )

  const deliveredOrders = assignedOrders.filter(
    order => order.deliveryStatus === "delivered"
  )

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      <div className="w-64 bg-white shadow-xl border-r flex flex-col">

        <div className="p-6 text-2xl font-bold text-blue-600 border-b">
          Delivery Panel
        </div>

        <nav className="flex-1 p-4 space-y-3">

          <Link to="/delivery-dashboard" className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50">
            <MdDashboard className="text-xl text-blue-600"/>
            Dashboard
          </Link>

          <Link to="/delivery-dashboard/delivery-active-deliveries" className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50">
            <FaTruck className="text-blue-600"/>
            Active Deliveries
          </Link>

          <Link to="/delivery-dashboard/delivery-history" className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50">
            <FaCheckCircle className="text-blue-600"/>
            Delivery History
          </Link>

        </nav>

        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="text-gray-700 hover:text-white hover:bg-blue-700 p-2 rounded w-full"
          >
            Logout
          </button>
        </div>

      </div>

      <div className="flex-1 flex flex-col">

        <header className="bg-white shadow-sm p-5 flex justify-between items-center">

          <h1 className="text-2xl font-semibold text-gray-700">
            Delivery Dashboard
          </h1>

          <div className="flex items-center gap-3">

            {user?._id && (
              <div className="cursor-pointer">
                {user?.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt={user.name}
                    className="w-24 h-16 rounded-full object-cover border-2 border-white shadow"
                  />
                ) : (
                  <FaRegCircleUser className="text-3xl text-slate-700" />
                )}
              </div>
            )}
          </div>

        </header>

        <div className="p-6 overflow-y-auto">

          {isDashboardHome && (

            <>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-4">
                  <div className="bg-blue-100 p-4 rounded-full">
                    <FaClipboardList className="text-blue-600 text-xl"/>
                  </div>
                  <div>
                    <p className="text-gray-500">Assigned Orders</p>
                    <h2 className="text-2xl font-bold text-gray-700">
                      {assignedOrders.length}
                    </h2>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-4">
                  <div className="bg-yellow-100 p-4 rounded-full">
                    <FaTruck className="text-yellow-600 text-xl"/>
                  </div>
                  <div>
                    <p className="text-gray-500">Picked Up</p>
                    <h2 className="text-2xl font-bold text-gray-700">
                      {pickedUpOrders.length}
                    </h2>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-4">
                  <div className="bg-green-100 p-4 rounded-full">
                    <FaCheckCircle className="text-green-600 text-xl"/>
                  </div>
                  <div>
                    <p className="text-gray-500">Delivered</p>
                    <h2 className="text-2xl font-bold text-gray-700">
                      {deliveredOrders.length}
                    </h2>
                  </div>
                </div>

              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">

                <h2 className="text-xl font-semibold text-gray-700 mb-5">
                  Assigned Deliveries
                </h2>

                <table className="w-full text-left">

                  <thead>
                    <tr className="border-b text-gray-600 text-sm">
                      <th className="p-3">Order</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Address</th>
                      <th className="p-3">Pincode</th>
                      <th className="p-3">Items</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Payment</th>
                      <th className="p-3">Update Payment Status</th>
                      <th className="p-3">Delivery Status</th>
                      <th className="p-3">Navigate</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {assignedOrders.map(order => (

                      <tr key={order._id} className="border-b hover:bg-gray-50">

                        <td className="p-3 font-medium">
                          #{order._id.slice(-6)}
                        </td>

                        <td className="p-3">
                          {order.userId?.name}
                        </td>

                        <td className="p-3">
                          {order.addressId?.phoneNumber || "N/A"}
                        </td>

                        <td className="p-3">
                          {formatAddress(order.addressId)}
                        </td>

                        <td className="p-3">
                          {order.addressId?.pincode || "N/A"}
                        </td>

                        <td className="p-3">
                          {order.products?.length || 0} items
                        </td>

                        <td className="p-3">
                          ₹{order.totalAmount}
                        </td>

                        <td className="p-3">
                          {order.paymentMethod} <p className="capitalize">({order.paymentStatus})</p>
                        </td>

                        <td className="p-3">
                         {order.paymentMethod === "COD" &&
                          order.paymentStatus === "pending" && (
                        <button onClick={() => updatePaymentStatus(order._id)}
                            className="bg-green-600 text-white px-3 py-1 rounded ml-2"
                            >
                              Receive Payment
                        </button>
                         )}
                        </td>

                        <td className="p-3">
                          <span className={`px-3 py-1 rounded-full text-xs capitalize ${getStatusColor(order.deliveryStatus)}`}>
                            {order.deliveryStatus}
                          </span>
                        </td>

                        <td className="p-3">
                          <button
                            onClick={()=>openGoogleNavigation(order.addressId)}
                            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                          >
                            Navigate
                          </button>
                        </td>

                        <td className="p-3">

                          <button
                            onClick={()=>{
                              setSelectedOrder(order)
                              setDeliveryStatus(order.deliveryStatus)
                              setOpenModal(true)
                            }}
                            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                          >
                            Status Update
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </>
          )}

          <Outlet/>

        </div>

      </div>

      {openModal && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-lg w-96">

            <h2 className="text-lg font-semibold mb-4">
              Update Delivery Status
            </h2>

            <select
              value={deliveryStatus}
              onChange={(e)=>setDeliveryStatus(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            >

              <option value="returned">Returned</option>
              <option value="picked_up">Picked Up</option>
              <option value="pickup_failed">Pickup Failed</option>
              <option value="out_for_delivery">Out For Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="delivery_failed">Delivery Failed</option>

            </select>

            <div className="flex justify-end gap-3">

              <button
                onClick={()=>setOpenModal(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={updateDeliveryStatus}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Update
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default DeliveryDashboard