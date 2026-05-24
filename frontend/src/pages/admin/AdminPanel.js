import { useDispatch, useSelector } from "react-redux"
import { Link, Outlet, useNavigate } from "react-router-dom"
import { useEffect, useState, useRef } from "react"
import SummaryApi from "../../common"
import { toast } from "react-toastify"
import { setUserDetails } from "../../store/userSlice"
import { FaRegCircleUser } from "react-icons/fa6"
import { FiUsers, FiBox, FiLogOut, FiHome } from "react-icons/fi"
import { BiCategoryAlt } from "react-icons/bi";
import { MdOutlineLocalShipping, MdOutlinePersonAdd } from "react-icons/md";
import { MdOutlineReviews } from "react-icons/md";

/* ================= COUNT UP ANIMATION HOOK ================= */
const useCountUp = (value, duration = 800) => {
  const [displayValue, setDisplayValue] = useState(0);
  const frame = useRef();

  useEffect(() => {
    let start = 0;
    const increment = value / (duration / 16);

    const animate = () => {
      start += increment;

      if (start >= value) {
        setDisplayValue(value);
        cancelAnimationFrame(frame.current);
        return;
      }

      setDisplayValue(Math.floor(start));
      frame.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(frame.current);
  }, [value]);

  return displayValue;
};

const AdminPanel = () => {

  const user = useSelector((state) => state?.user?.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  /* ================= DASHBOARD STATS ================= */
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalRevenue: 0
  });

  const usersCount = useCountUp(stats.totalUsers);
  const productsCount = useCountUp(stats.totalProducts);
  const revenueCount = useCountUp(stats.totalRevenue);

  const fetchDashboardStats = async () => {
    try {
      const res = await fetch(
        SummaryApi.adminStatistics.url,
        { credentials: "include" }
      );

      const data = await res.json();

      if (data.success) {
        setStats(data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  /* ================= LOGOUT ================= */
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

            <Link to="/admin-panel" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <FiHome className="text-2xl" /> Dashboard
            </Link>

            <Link to={"all-users"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <FiUsers className="text-2xl" /> All Users
            </Link>

            <Link to={"all-products"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <FiBox className="text-2xl"/> All Products
            </Link>

            <Link to={"add-category"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <BiCategoryAlt className="text-2xl"/> Add Category
            </Link>

            <Link to={"order-managemnet"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <MdOutlineLocalShipping className="text-2xl"/> Orders Management
            </Link>

            <Link to={"assign-delivery"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <MdOutlineLocalShipping className="text-2xl"/> Assign Deliveries
            </Link>

            <Link to={"complaint-review"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <MdOutlineReviews className="text-2xl"/> Ratings & Reviews
            </Link>

            <Link to={"complaint-manager"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <MdOutlineReviews className="text-2xl"/> Complaint Manager
            </Link>

             <Link to={"approve-seller"} className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition">
              <MdOutlinePersonAdd className="text-2xl"/> Approve Sellers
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

        <main className="p-8 flex-1 overflow-y-auto">

          {/* ===== KPI CARDS ===== */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
              <div className="flex justify-between">
                <h2 className="font-semibold">Total Users</h2>
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+12% ↑</span>
              </div>
              <p className="text-4xl font-bold mt-4">{usersCount}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
              <div className="flex justify-between">
                <h2 className="font-semibold">Total Products</h2>
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+5% ↑</span>
              </div>
              <p className="text-4xl font-bold mt-4">{productsCount}</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg hover:scale-[1.02] transition">
              <div className="flex justify-between">
                <h2 className="font-semibold">Revenue</h2>
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+18% ↑</span>
              </div>
              <p className="text-4xl font-bold mt-4">
                ₹{revenueCount.toLocaleString()}
              </p>
            </div>

          </div>

          {/* ===== QUICK ACTIONS ===== */}
          <div className="mt-8 bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

              <Link to="all-products" className="p-4 rounded-lg border hover:bg-gray-50 text-center">
                📦 Manage Products
              </Link>

              <Link to="order-managemnet" className="p-4 rounded-lg border hover:bg-gray-50 text-center">
                🚚 Orders
              </Link>

              <Link to="complaint-manager" className="p-4 rounded-lg border hover:bg-gray-50 text-center">
                🛠 Complaints
              </Link>

              <Link to="all-users" className="p-4 rounded-lg border hover:bg-gray-50 text-center">
                👥 Users
              </Link>

            </div>
          </div>

          {/* CHILD ROUTES */}
          <div className="w-full h-full pt-6">
            <Outlet />
          </div>

        </main>
      </div>
    </div>
  )
}

export default AdminPanel