import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import { TbEdit } from "react-icons/tb";
import { MdDeleteSweep } from "react-icons/md";
import { IoAdd } from "react-icons/io5";

const UserAddressPage = () => {

  const emptyAddress = {
    fullName: "",
    phoneNumber: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India"
  };

  const [addressList, setAddressList] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState(emptyAddress);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // ================= FETCH =================
  const fetchAddress = async () => {
    const res = await fetch(SummaryApi.getUserAddress.url, {
      credentials: "include"
    });
    const data = await res.json();
    if (data.success) setAddressList(data.data);
  };

  useEffect(() => {
    fetchAddress();
  }, []);

  // ================= INPUT =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? SummaryApi.updateUserAddress.url
      : SummaryApi.AddUserAddress.url;

    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(
        editingId ? { ...formData, _id: editingId } : formData
      )
    });

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyAddress);
    fetchAddress();
  };

  // ================= EDIT =================
  const handleEdit = (address) => {
    setFormData(address);
    setEditingId(address._id);
    setShowForm(true);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    await fetch(SummaryApi.deleteUserAddress.url, {
      method: SummaryApi.deleteUserAddress.method,
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ _id: id })
    });
    fetchAddress();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6">

      {/* PAGE CONTAINER */}
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-slate-800">
              My Addresses
            </h1>
            <p className="text-slate-500 text-sm">
              Manage your delivery locations
            </p>
          </div>

          <button
            onClick={() => {
              setShowForm(true);
              setEditingId(null);
              setFormData(emptyAddress);
            }}
            className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl
                       hover:scale-105 transition shadow-lg"
          >
            <IoAdd className="text-lg" />
            Add Address
          </button>
        </div>

        {/* ADDRESS LIST */}
        <div className="grid gap-6">

          {addressList.map((addr) => (
            <div
              key={addr._id}
              className={`group relative rounded-2xl p-[1px]
                ${selectedId === addr._id
                  ? "bg-gradient-to-r from-blue-500 to-indigo-500"
                  : "bg-transparent"}`}
            >

              {/* Glass Card */}
              <div className="flex justify-between gap-6
                bg-white/70 backdrop-blur-lg
                rounded-2xl p-6 shadow-md
                hover:shadow-xl transition-all">

                {/* LEFT CONTENT */}
                <div className="flex gap-4">

                  <input
                    type="radio"
                    className="mt-2 accent-blue-600"
                    checked={selectedId === addr._id}
                    onChange={() => setSelectedId(addr._id)}
                  />

                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-slate-800">
                      {addr.fullName}
                    </h3>

                    <p className="text-blue-600 font-medium">
                      {addr.phoneNumber}
                    </p>

                    <p className="text-slate-700">{addr.address}</p>

                    <p className="text-slate-600">
                      {addr.city}, {addr.state} — {addr.pincode}
                    </p>

                    <p className="text-sm text-slate-500">
                      {addr.country}
                    </p>
                  </div>
                </div>

                {/* ACTION RAIL */}
                <div className="flex flex-col gap-3 opacity-70 group-hover:opacity-100 transition">

                  <button
                    onClick={() => handleEdit(addr)}
                    className="w-11 h-11 flex items-center justify-center
                      rounded-xl bg-green-50 text-green-600
                      hover:bg-green-600 hover:text-white
                      hover:scale-110 transition shadow"
                  >
                    <TbEdit className="text-xl" />
                  </button>

                  <button
                    onClick={() => handleDelete(addr._id)}
                    className="w-11 h-11 flex items-center justify-center
                      rounded-xl bg-red-50 text-red-600
                      hover:bg-red-600 hover:text-white
                      hover:scale-110 transition shadow"
                  >
                    <MdDeleteSweep className="text-xl" />
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MODAL FORM ================= */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm
                        flex items-center justify-center z-50">

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-2xl
                       w-full max-w-lg p-8 space-y-4 animate-[fadeIn_.25s_ease]"
          >
            <h2 className="text-xl font-semibold text-slate-800">
              {editingId ? "Edit Address" : "Add Address"}
            </h2>

            {/* INPUT GRID */}
            <div className="grid gap-3">

              {Object.keys(emptyAddress).map((key) => (
                <input
                  key={key}
                  name={key}
                  placeholder={key.replace(/([A-Z])/g, " $1")}
                  value={formData[key]}
                  onChange={handleChange}
                  required
                  className="border rounded-lg px-3 py-2
                             focus:outline-none focus:ring-2
                             focus:ring-blue-500"
                />
              ))}

            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-3 pt-3">

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-lg border hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-black text-white px-5 py-2 rounded-lg
                           hover:scale-105 transition shadow"
              >
                Save Address
              </button>

            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default UserAddressPage