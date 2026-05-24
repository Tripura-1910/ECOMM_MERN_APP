import React, { useEffect, useState } from "react"
import SummaryApi from '../../common'
import { toast } from 'react-toastify'

const AdminComplaintsReviews = () => {

  // ================= STATES =================
  const [records, setRecords] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // ================= FETCH DATA =================
  const fetchReviews = async () => {
    try {
      const res = await fetch(SummaryApi.getAllReviewsAdmin.url); // change base url if needed
      const data = await res.json();

      if (data.success) {
        // transform backend response → UI format
        const formatted = data.data.map((item) => ({
          id: item._id,
          type: "review",
          customer: item.userId?.name || "Unknown User",
          product: item.productId?.productName || "Product",
          rating: item.rating,
          message: item.comment,
          status: item.status || "approved",
          date: new Date(item.createdAt).toLocaleDateString(),
        }));

        setRecords(formatted);
      }
    } catch (err) {
      console.error("Fetch reviews error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // ================= STATUS STYLE =================
  const getStatusStyle = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "open":
        return "bg-yellow-100 text-yellow-700";
      case "resolved":
        return "bg-blue-100 text-blue-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "flagged":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // ================= UPDATE STATUS =================
const updateStatus = async (id, newStatus) => {

  const loadingToast = toast.loading("Updating status...");

  try {
    const response = await fetch(
      `${SummaryApi.updateReviewStatusAdmin.url}/${id}`,
      {
        method: SummaryApi.updateReviewStatusAdmin.method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to update status");
    }

    // ✅ optimistic UI update
    setRecords(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );

    toast.dismiss(loadingToast);
    toast.success(`Review ${newStatus} successfully`);

    // ✅ CLOSE DRAWER AFTER SUCCESS
   
      setSelectedItem(null)   // hides the side box
    
    // optional refresh
    fetchReviews();

  } catch (err) {
    toast.dismiss(loadingToast);
    toast.error(err.message || "Status update failed");
    console.error("Status update failed", err);
  }
};

  // ================= STAR RENDER =================
  const renderStars = (rating) => {
    if (!rating) return "-";
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading Reviews...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-2xl font-semibold mb-6">
          Reviews Management
        </h1>

        {/* ================= TABLE ================= */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="p-4">ID</th>
                <th>Type</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {records.map(item => (
                <tr key={item.id} className="border-t hover:bg-slate-50">
                  <td className="p-4 font-medium">{item.id.slice(-6)}</td>

                  <td>⭐ Review</td>

                  <td>{item.customer}</td>
                  <td>{item.product}</td>

                  <td className="text-yellow-600">
                    {renderStars(item.rating)}
                  </td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>{item.date}</td>

                  <td>
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>

      {/* ================= DETAILS DRAWER ================= */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/40 flex justify-end z-50">

          <div className="w-full max-w-md bg-white h-full shadow-xl p-6 overflow-y-auto">

            <div className="flex justify-between mb-4">
              <h2 className="text-lg font-semibold">Details</h2>
              <button onClick={() => setSelectedItem(null)}>✕</button>
            </div>

            <p className="font-medium">{selectedItem.customer}</p>

            <p className="text-sm text-gray-500 mb-3">
              Product: {selectedItem.product}
            </p>

            <p className="text-yellow-600 mb-3">
              {renderStars(selectedItem.rating)}
            </p>

            <div className="bg-gray-100 p-4 rounded-lg text-sm">
              {selectedItem.message}
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-6 space-y-2">

              <button
                onClick={() => updateStatus(selectedItem.id, "approved")}
                className="w-full bg-green-600 text-white py-2 rounded-lg"
              >
                Approve Review
              </button>

              <button
                onClick={() => updateStatus(selectedItem.id, "resolved")}
                className="w-full bg-blue-600 text-white py-2 rounded-lg"
              >
                Mark Resolved
              </button>

              <button
                onClick={() => updateStatus(selectedItem.id, "rejected")}
                className="w-full bg-red-600 text-white py-2 rounded-lg"
              >
                Reject / Remove
              </button>

            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default AdminComplaintsReviews