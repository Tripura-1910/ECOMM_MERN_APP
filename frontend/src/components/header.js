import React, { useContext, useState } from "react";
import Logo from "./logo";
import { GrSearch } from "react-icons/gr";
import { FaRegCircleUser, FaCartShopping } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import { setUserDetails } from "../store/userSlice";
import Context from "../context"
import { FaBagShopping } from "react-icons/fa6";
import { BsHeartFill } from "react-icons/bs";

const Header = () => {
  const user = useSelector((state) => state?.user?.user);
  const dispatch = useDispatch();
  const [menuDisplay, setMenuDisplay] = useState(false);
  const navigate = useNavigate();
  const context = useContext(Context);

  const searchInput = useLocation();
  const URLSearch = new URLSearchParams(searchInput?.search);
  const searchQuery = URLSearch.getAll("q");
  const [search, setSearch] = useState(searchQuery);

  // ================= LOGOUT =================
  const handleLogout = async () => {
    const fetchData = await fetch(SummaryApi.logout_user.url, {
      method: SummaryApi.logout_user.method,
      credentials: "include",
    });

    const data = await fetchData.json();

    if (data.success) {
      toast.success(data.message);
      dispatch(setUserDetails(null));
      navigate("/");
    }

    if (data.error) toast.error(data.message);
  };

  // ================= SEARCH =================
  const handleSearch = (e) => {
    const { value } = e.target;
    setSearch(value);

    if (value) navigate(`/search?q=${value}`);
    else navigate("/search");
  };

  return (
    <header
      className="sticky top-0 z-50
                 backdrop-blur-xl bg-white/70
                 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 h-26 flex items-center justify-between">

        {/* ================= LOGO ================= */}
        <Link to="/" className="flex items-center">
          <Logo w={100} h={90} />
        </Link>

        {/* ================= SEARCH BAR ================= */}
        <div
          className="hidden lg:flex items-center
                     w-full max-w-md mx-6
                     bg-white rounded-full
                     border border-slate-200
                     focus-within:ring-2 focus-within:ring-red-500
                     transition shadow-sm"
        >
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 outline-none rounded-full text-sm"
            onChange={handleSearch}
            value={search}
          />

          <div
            className="h-10 w-12 flex items-center justify-center
                       bg-red-600 text-white rounded-r-full"
          >
            <GrSearch />
          </div>
        </div>

        {/* ================= RIGHT ACTIONS ================= */}
        <div className="flex items-center gap-6">

          {/* PROFILE */}
          <div
  className="relative"
  onClick={() => setMenuDisplay(true)}
>
            {user?._id && (
              <div
                className="cursor-pointer"
                onClick={() => setMenuDisplay((prev) => !prev)}
              >
                {user?.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover
                               border-2 border-white shadow"
                  />
                ) : (
                  <FaRegCircleUser className="text-3xl text-slate-700" />
                )}
              </div>
            )}

            {/* DROPDOWN */}
            {menuDisplay && (
  <div
   
    className="absolute right-0 top-12 w-48
               bg-white rounded-xl shadow-xl
               border border-slate-200
               overflow-hidden animate-[fadeIn_.2s_ease]"
  >
                <nav className="flex flex-col text-sm">
                  <Link
                    to="/user-profile"
                    className=" text-md font-medium px-16 py-3 hover:bg-slate-100 transition"
                    onMouseLeave={() => setMenuDisplay(false)}
                  >
                    Profile
                  </Link>
                </nav>
              </div>
            )}
          </div>

          {/* CART */}
          {user?._id && (
            <Link
              to="/user-cart"
              className="relative text-2xl text-slate-700 hover:scale-110 transition"
            >
              <FaCartShopping />

              <div
                className="absolute -top-2 -right-3
                           bg-red-600 text-white
                           w-5 h-5 rounded-full
                           flex items-center justify-center
                           text-xs font-medium shadow"
              >
                {context?.cartProductCount}
              </div>
            </Link>
          )}

             

          {
           user?._id && (
            <Link to="/user-orders" className="relative text-2xl text-slate-700 hover:scale-110 transition">
             <FaBagShopping/>
               <div
                className="absolute -top-2 -right-3
                           bg-red-600 text-white
                           w-5 h-5 rounded-full
                           flex items-center justify-center
                           text-xs font-medium shadow"
              >
                {context?.orderProductCount}
              </div>
             </Link>
           )
          }

         

          {/* LOGIN / LOGOUT */}
          <div>
            {user?._id ? (
              <button
                onClick={handleLogout}
                className="px-5 py-1.5 rounded-full
                           bg-red-600 text-white
                           hover:bg-red-700
                           hover:scale-105
                           transition shadow"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="px-5 py-1.5 rounded-full
                           bg-red-600 text-white
                           hover:bg-red-700
                           hover:scale-105
                           transition shadow"
              >
                Login
              </Link>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;