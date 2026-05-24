import { useDispatch, useSelector } from "react-redux"
import { Link, Outlet, useNavigate } from "react-router-dom"
import { useEffect, useState, useRef } from "react"
import SummaryApi from "../../common"
import { toast } from "react-toastify"
import { setUserDetails } from "../../store/userSlice"
import { FaRegCircleUser } from "react-icons/fa6"
import { FiBox, FiLogOut, FiHome, FiAlertCircle } from "react-icons/fi"
import { MdOutlineLocalShipping } from "react-icons/md"
import { MdOutlineReviews } from "react-icons/md"

/* ================= COUNT UP ANIMATION HOOK ================= */
const useCountUp = (value, duration = 800) => {
  const [displayValue, setDisplayValue] = useState(0)
  const frame = useRef()

  useEffect(() => {
    let start = 0
    const increment = value / (duration / 16)

    const animate = () => {
      start += increment

      if (start >= value) {
        setDisplayValue(value)
        cancelAnimationFrame(frame.current)
        return
      }

      setDisplayValue(Math.floor(start))
      frame.current = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(frame.current)
  }, [value])

  return displayValue
}

const SellerDashboard = () => {

  const user = useSelector((state) => state?.user?.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalEarnings: 0
  })

  const [recentOrders, setRecentOrders] = useState([])
  const [pendingComplaints, setPendingComplaints] = useState(0)

  const productsCount = useCountUp(stats.totalProducts)
  const ordersCount = useCountUp(stats.totalOrders)
  const earningsCount = useCountUp(stats.totalEarnings)

  const fetchSellerStats = async () => {
    try {
      const res = await fetch(
        SummaryApi.sellerStatistics?.url,
        { credentials: "include" }
      )

      const data = await res.json()

      console.log("Dashboard:", data)

     if (data.success) {
  setStats(prev => ({
    ...prev,
    ...data.data   // merge instead of overwrite
  }))
}

    } catch (err) {
      console.log(err)
    }
  }

const fetchDashboardExtras = async () => {
  try {
    const res = await fetch(
      SummaryApi.sellerDashboardExtras?.url,
      { credentials: "include" }
    )

    const data = await res.json()

    console.log("Dashboard Extras:", data)

    if (data.success) {
      setRecentOrders(data.data.recentOrders || [])
      setPendingComplaints(data.data.pendingComplaints || 0)
    }

  } catch (err) {
    console.log(err)
  }
}

  useEffect(() => {
    fetchSellerStats()
    fetchDashboardExtras()
  }, [])

  const handleLogout = async () => {
    const fetchData = await fetch(SummaryApi.logout_user.url, {
      method: SummaryApi.logout_user.method,
      credentials: 'include'
    })

    const data = await fetchData.json()

    if (data.success) {
      toast.success(data.message)
      dispatch(setUserDetails(null))
      navigate('/')
    }

    if (data.error) {
      toast.error(data.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 shadow-lg flex flex-col justify-between bg-white">

        <div>
          {/* PROFILE */}
          <div className="flex flex-col items-center py-8 border-b">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-200">
              {
                user?.profilePic ? (
                  <img
                    src={user?.profilePic}
                    alt={user?.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl text-gray-400">
                    <FaRegCircleUser />
                  </div>
                )
              }
            </div>

            <p className="mt-4 font-semibold text-lg capitalize">
              {user?.name}
            </p>
            <span className="text-sm text-gray-500">
              {user?.role}
            </span>
          </div>

          {/* NAVIGATION */}
          <nav className="mt-6 flex flex-col">

            <Link to="/seller-dashboard" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <FiHome className="text-2xl" /> Dashboard
            </Link>

            <Link to="seller-products" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <FiBox className="text-2xl" /> My Products
            </Link>

            <Link to="seller-orders" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <MdOutlineLocalShipping className="text-2xl" /> Orders
            </Link>

            <Link to="seller-reviews" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <MdOutlineReviews className="text-2xl" /> Reviews
            </Link>

            <Link to="seller-complaints" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <FiAlertCircle className="text-2xl" /> Complaints
            </Link>

          </nav>
        </div>

        {/* LOGOUT */}
        <div className="p-6 border-t">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>

      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 flex flex-col">

        <main className="p-8 flex-1 overflow-y-auto space-y-8">

          {/* WELCOME */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-2xl shadow-lg flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">
                Welcome back, {user?.name} 👋
              </h1>
              <p className="mt-2 text-sm opacity-90">
                Here’s what’s happening with your store today.
              </p>
            </div>

            <Link
              to="seller-products"
              className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Manage Products
            </Link>
          </div>

          {/* KPI CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-xl shadow-md border">
              <h2 className="text-gray-500">My Products</h2>
              <p className="text-4xl font-bold mt-2">{productsCount}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border">
              <h2 className="text-gray-500">Total Orders</h2>
              <p className="text-4xl font-bold mt-2">{ordersCount}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border">
              <h2 className="text-gray-500">Total Earnings</h2>
              <p className="text-4xl font-bold mt-2">
                ₹{earningsCount.toLocaleString()}
              </p>
            </div>

          </div>

          {/* QUICK ACTIONS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

           

          

            <Link
              to="seller-complaints"
              className="bg-red-600 text-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              {pendingComplaints > 0
                ? `${pendingComplaints} Pending Complaints`
                : "No Pending Complaints"}
            </Link>

          </div>

          {/* RECENT ORDERS */}
          <div className="bg-white p-6 rounded-xl shadow-md border">
            <div className="flex justify-between mb-4">
              <h2 className="font-semibold text-lg">Recent Orders</h2>
              <Link
                to="seller-orders"
                className="text-sm text-indigo-600 hover:underline"
              >
                View All
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <p className="text-gray-500 text-sm">
                No recent orders yet.
              </p>
            ) : (
              <div className="space-y-4">
                {recentOrders.map(order => (
                  <div
                    key={order._id}
                    className="flex justify-between items-center border-b pb-3"
                  >
                    <div>
                      <p className="font-medium text-sm">
                        #{order._id.slice(-6)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.customerName}
                      </p>
                    </div>

                    <p className="font-semibold">
                      ₹{order.totalAmount}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Outlet />

        </main>
      </div>
    </div>
  )
}

export default SellerDashboard