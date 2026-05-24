import React, { useEffect, useState } from "react";
import SummaryApi from "../../common";
import { toast } from "react-toastify";
import { IoClose } from "react-icons/io5";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  resolved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700"
};

const SellerComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reply, setReply] = useState("");

  const fetchComplaints = async () => {
    try {
      const response = await fetch(
        SummaryApi.getSellerComplaints.url,
        {
          method: SummaryApi.getSellerComplaints.method,
          credentials: "include"
        }
      );

      const data = await response.json();

      if (data.success) {
        setComplaints(data.data);
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Failed to fetch complaints");
    } finally {
      setLoading(false);
    }
  };

  const updateComplaint = async (complaintId, newStatus) => {
    try {
      const response = await fetch(
        `${SummaryApi.updateSellerComplaint.url}/${complaintId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            status: newStatus,
            sellerReply: reply
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Complaint updated");
        setReply("");
        setSelectedComplaint(null);
        fetchComplaints();
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Update failed");
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (loading) {
    return <div className="p-10 text-center">Loading Complaints...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">

      <h1 className="text-3xl font-bold mb-8">Seller Complaints</h1>

      {/* GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {complaints.map(item => (
          <div
            key={item._id}
            onClick={() => {
              setSelectedComplaint(item);
              setReply(item.sellerReply || "");
            }}
            className="cursor-pointer bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-white/40"
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold text-sm">
                {item.productId?.productName}
              </p>
              <span
                className={`px-2 py-1 text-xs rounded-full ${statusColors[item.status]}`}
              >
                {item.status}
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-2">
              {item.userId?.name}
            </p>

            <p className="text-sm mt-3 line-clamp-2">
              {item.message}
            </p>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedComplaint(null)}
          ></div>

          {/* MODAL BOX */}
          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl w-[95%] max-w-3xl max-h-[90vh] overflow-y-auto p-8 border border-white/50">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedComplaint(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-200 transition"
            >
              <IoClose size={24} />
            </button>

            {/* HEADER */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold">
                {selectedComplaint.productId?.productName}
              </h2>
              <p className="text-gray-500 text-sm">
                {new Date(selectedComplaint.createdAt).toLocaleString()}
              </p>
            </div>

            {/* STATUS */}
            <div className="mb-6">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium uppercase ${statusColors[selectedComplaint.status]}`}
              >
                {selectedComplaint.status}
              </span>
            </div>

            {/* CUSTOMER */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Customer</h3>
              <p>{selectedComplaint.userId?.name}</p>
              <p className="text-sm text-gray-500">
                {selectedComplaint.userId?.email}
              </p>
            </div>

            {/* COMPLAINT MESSAGE */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Complaint</h3>
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                {selectedComplaint.message}
              </div>
            </div>

            {/* EXISTING REPLY */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Previous Reply</h3>
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                {selectedComplaint.sellerReply || "No reply yet"}
              </div>
            </div>

            {/* WRITE REPLY */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Your Reply</h3>
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                className="w-full border rounded-lg p-3 min-h-[120px]"
                placeholder="Write your response..."
              />
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-4">
              <button
                onClick={() =>
                  updateComplaint(selectedComplaint._id, "resolved")
                }
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Mark Resolved
              </button>

              <button
                onClick={() =>
                  updateComplaint(selectedComplaint._id, "rejected")
                }
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Reject
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default SellerComplaints;