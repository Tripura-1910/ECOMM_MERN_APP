import React, { useEffect, useState } from "react";
import SummaryApi from "../common";

const complaintStatusStyle = (status) => {
  switch (status) {
    case "resolved":
      return "bg-green-100 text-green-700";
    default:
      return "bg-yellow-100 text-yellow-700";
  }
};

const UserComplaints = () => {

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH COMPLAINTS =================
  const fetchComplaints = async () => {
    try {
      const res = await fetch(
        SummaryApi.getUserComplaintsAll.url,
        { credentials: "include" }
      );

      const data = await res.json();

      if (data.success) {
        setComplaints(data.data);
      }

    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="w-full max-w-5xl space-y-6">

        <h1 className="text-2xl font-semibold bg-black text-white text-center p-3 rounded-2xl">
          My Complaints
        </h1>

        {/* LOADING */}
        {loading && (
          <div className="text-center py-10 text-gray-500">
            Loading complaints...
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && complaints.length === 0 && (
          <div className="bg-white rounded-2xl shadow p-10 text-center text-gray-500">
            You haven't submitted any complaints yet.
          </div>
        )}

        {/* COMPLAINT LIST */}
        {complaints.map((complaint) => (

          <div
            key={complaint._id}
            className="bg-white rounded-2xl shadow p-6 space-y-4"
          >

            {/* HEADER */}
            <div className="flex justify-between items-center">

              <div>
                <p className="font-semibold">
                  Order ID: {complaint.orderId}
                </p>

                <span
                  className={`px-3 py-1 text-xs rounded-full font-semibold capitalize ${complaintStatusStyle(
                    complaint.status
                  )}`}
                >
                  {complaint.status}
                </span>
              </div>

              <p className="text-sm text-gray-500">
                {new Date(complaint.createdAt)
                  .toLocaleDateString()}
              </p>
            </div>

            {/* PRODUCT INFO */}
            <div className="flex gap-4 items-center border-t pt-4">

             

              <div>
                <p className="font-medium">
                  {complaint.productId?.productName}
                </p>
              </div>

            </div>

            {/* USER MESSAGE */}
            <div className="bg-red-50 border border-red-100 rounded-xl p-4">
              <p className="text-sm font-semibold text-red-600 mb-1">
                Your Complaint
              </p>

              <p className="text-gray-700 text-sm">
                {complaint.message}
              </p>
            </div>

            {/* ADMIN REPLY */}
            {complaint.adminReply && (

              <div className="bg-green-50 border border-green-100 rounded-xl p-4">

                <p className="text-sm font-semibold text-green-600 mb-1">
                  Admin Response
                </p>

                <p className="text-gray-700 text-sm">
                  {complaint.adminReply}
                </p>

              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
};

export default UserComplaints