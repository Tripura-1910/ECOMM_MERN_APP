import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import { toast } from "react-toastify";

const statusStyle = (status) => {
  switch (status) {
    case "resolved":
      return "bg-green-100 text-green-700";
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const AdminComplaintManager = () => {

  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [replyPopup, setReplyPopup] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [statusValue, setStatusValue] = useState("pending");
  const [loading, setLoading] = useState(true);

  // ================= FETCH =================
  const fetchComplaints = async () => {
    try {
      const res = await fetch(
        SummaryApi.getUserAdminComplaints.url,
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

  // ================= OPEN POPUP =================
  const openReplyPopup = () => {
    setReplyText(selectedComplaint.adminReply || "");
    setStatusValue(selectedComplaint.status || "pending");
    setReplyPopup(true);
  };

  // ================= SUBMIT =================
  const submitUpdate = async () => {

    if (!replyText.trim() && statusValue === selectedComplaint.status) {
      toast.error("No changes made");
      return;
    }

    const res = await fetch(
      SummaryApi.replyUserAdminComplaints.url,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          complaintId: selectedComplaint._id,
          reply: replyText,
          status: statusValue
        })
      }
    );

    const data = await res.json();
    toast(data.message);

    if (data.success) {
      setReplyPopup(false);
      setReplyText("");
      setSelectedComplaint(null);
      fetchComplaints();
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* ================= LEFT PANEL ================= */}
      <div className="w-2/5 border-r bg-white overflow-y-auto">

        <h2 className="text-xl font-semibold p-4 border-b">
          Complaint Tickets
        </h2>

        {loading && (
          <p className="p-4 text-gray-500">Loading...</p>
        )}

        {complaints.map((c) => (

          <div
            key={c._id}
            onClick={() => setSelectedComplaint(c)}
            className={`p-4 border-b cursor-pointer hover:bg-gray-50
              ${selectedComplaint?._id === c._id && "bg-gray-100"}
            `}
          >

            <div className="flex justify-between">
              <p className="font-medium text-sm">
                {c.productId?.productName}
              </p>

              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusStyle(c.status)}`}>
                {c.status}
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-1">
              {c.userId?.email}
            </p>

            <p className="text-xs text-gray-400">
              {new Date(c.createdAt).toLocaleDateString()}
            </p>

          </div>
        ))}
      </div>

      {/* ================= RIGHT PANEL ================= */}
      <div className="flex-1 p-6 overflow-y-auto">

        {!selectedComplaint ? (
          <div className="h-full flex items-center justify-center text-gray-400">
            Select a complaint to view details
          </div>
        ) : (
          <div className="space-y-5">

            <h2 className="text-xl font-semibold">
              Complaint Details
            </h2>

            <div className="flex gap-4 items-center bg-white p-4 rounded-xl shadow">
             

              <div>
                <p className="font-semibold">
                  {selectedComplaint.productId?.productName}
                </p>

                <p className="text-sm text-gray-500">
                  Order ID: {selectedComplaint.orderId?._id}
                </p>

                <p className="text-sm text-gray-500">
                  User: {selectedComplaint.userId?.email}
                </p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 p-4 rounded-xl">
              <p className="font-semibold text-red-600 mb-2">
                Customer Complaint
              </p>
              <p>{selectedComplaint.message}</p>
            </div>

            {selectedComplaint.adminReply && (
              <div className="bg-green-50 border border-green-200 p-4 rounded-xl">
                <p className="font-semibold text-green-600 mb-2">
                  Admin Reply
                </p>
                <p>{selectedComplaint.adminReply}</p>
              </div>
            )}

            <button
              onClick={openReplyPopup}
              className="bg-black text-white px-5 py-2 rounded-lg"
            >
              Update / Reply
            </button>

          </div>
        )}
      </div>

      {/* ================= POPUP ================= */}
      {replyPopup && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white w-[450px] p-6 rounded-xl space-y-5 shadow-xl">

            <h3 className="font-semibold text-lg">
              Update Complaint
            </h3>

            {/* STATUS SELECT */}
            <div>
              <label className="text-sm font-medium">
                Status
              </label>

              <select
                value={statusValue}
                onChange={(e) => setStatusValue(e.target.value)}
                className="w-full mt-1 border rounded-lg p-2"
              >
                <option value="pending">Pending</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            {/* REPLY */}
            <div>
              <label className="text-sm font-medium">
                Admin Reply
              </label>

              <textarea
                rows="4"
                className="w-full mt-1 border rounded-lg p-3"
                placeholder="Write your response..."
                value={replyText}
                onChange={(e)=>setReplyText(e.target.value)}
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={()=>setReplyPopup(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={submitUpdate}
                className="bg-black text-white px-4 py-2 rounded-lg"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminComplaintManager