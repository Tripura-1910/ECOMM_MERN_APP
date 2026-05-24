import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import UserAddressPage from "../components/UserAddress";
import ProfileInfoCard from "../components/profileInfoCard";

const UserProfile = () => {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  

  // ================= FETCH USER =================
  const fetchUserDetails = async () => {
    try {
      const response = await fetch(SummaryApi.currentUser.url, {
        method: SummaryApi.currentUser.method,
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) setUser(data.data);
      else toast.error(data.message);

    } catch {
      toast.error("Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };






  // ================= DELETE ACCOUNT =================
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Delete your account permanently?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(SummaryApi.deleteUser.url, {
        method: SummaryApi.deleteUser.method,
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Account deleted");
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Failed to delete account");
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center
                      bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="animate-pulse text-xl font-semibold text-slate-600">
          Loading Profile...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">
        No user data found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6">

      <div className="max-w-6xl mx-auto space-y-10">

        {/* ================= PROFILE HERO ================= */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl">

          {/* Gradient Banner */}
          <div className="h-40 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

          {/* Glass Card */}
          <div className="bg-white/70 backdrop-blur-xl px-8 pb-8">

            <div className="-mt-20 flex flex-col md:flex-row md:items-end gap-6">

              {/* PROFILE IMAGE */}
             <div  className="w-36 h-36 rounded-full border-4 border-white
             shadow-xl overflow-hidden bg-slate-200 cursor-pointer
             hover:scale-105 transition">

                {user.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full
                                  text-5xl font-bold text-slate-500">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* USER INFO */}
              <div className="flex-1">
                <h1 className="text-3xl font-semibold text-slate-800">
                  {user.name}
                </h1>

                

                <span
                  className={`inline-block mt-3 px-4 py-1 text-sm rounded-full font-medium
                  ${
                    user.email === "ADMIN"
                      ? "bg-red-100 text-red-600"
                      : "bg-emerald-100 text-emerald-600"
                  }`}
                >
                  {user.email}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= INFO GRID ================= */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <InfoCard title="User ID" value={user._id} />
          <InfoCard
            title="Account Created"
            value={new Date(user.createdAt).toLocaleString()}
          />
          <InfoCard
            title="Last Updated"
            value={new Date(user.updatedAt).toLocaleString()}
          />
          <ProfileInfoCard title={"Complaints"} children={
            <Link to="/user-complaints" className="text-red-600 hover:text-red-800">
              View My Complaints
            </Link>
          }/>

           <ProfileInfoCard title={"Review's Posted"} children={
            <Link to="/user-reviews" className="text-red-600 hover:text-red-800">
              View My Reviews
            </Link>
          }/>
          

        </div>

        {/* ================= DANGER ZONE ================= */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-md">

          <h3 className="text-lg font-semibold text-red-600 mb-2">
            Danger Zone
          </h3>

          <p className="text-sm text-slate-600 mb-4">
            Deleting your account will permanently remove all your data.
          </p>

          <button
            onClick={handleDeleteAccount}
            className="bg-red-600 hover:bg-red-700 text-white
                       px-6 py-2 rounded-xl shadow
                       hover:scale-105 transition"
          >
            Delete Account
          </button>
        </div>

        {/* ================= ADDRESS SECTION ================= */}
        <UserAddressPage />

      </div>

  
    </div>
  );
};

// ================= REUSABLE INFO CARD =================
const InfoCard = ({ title, value }) => (
  <div className="bg-white/70 backdrop-blur-lg rounded-2xl
                  p-5 shadow-md hover:shadow-xl transition">
    <p className="text-sm text-slate-500">{title}</p>
    <p className="font-semibold text-slate-800 break-all mt-1">
      {value}
    </p>


  </div>
);

export default UserProfile;