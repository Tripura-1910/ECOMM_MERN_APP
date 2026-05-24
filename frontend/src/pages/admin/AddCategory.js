import React, { useEffect, useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import uploadImage from "../../helpers/uploadImage";
import SummaryApi from "../../common";


const AddCategory = () => {

  const [data, setData] = useState({
    categoryName: "",
    
  });


  const [allCategories, setAllCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [editName, setEditName] = useState("");

  const fetchAllCategories = async() => {
    const response = await fetch(SummaryApi.fetchAllCategoryAdmin.url)
    const dataResponse = await response.json()

    setAllCategories(dataResponse?.data || [])
  }

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };


  const handleCategoryClick = (category) => {
  setSelectedCategory(category);
  setEditName(category.categoryName);
  setOpenModal(true);
};

const handleUpdateCategory = async () => {
  const response = await fetch(SummaryApi.updateCategoryAdmin.url, {
    method: SummaryApi.updateCategoryAdmin.method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      id: selectedCategory._id,
      categoryName: editName.trim().toLowerCase()
    })
  });

  const result = await response.json();

  if (result.success) {
    toast.success("Category updated");
    setOpenModal(false);
    fetchAllCategories();
  } else {
    toast.error(result.message);
  }
};

const handleDeleteCategory = async () => {
  const response = await fetch(SummaryApi.deleteCategoryAdmin.url, {
    method: SummaryApi.deleteCategoryAdmin.method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      id: selectedCategory._id
    })
  });

  const result = await response.json();

  if (result.success) {
    toast.success("Category deleted");
    setOpenModal(false);
    fetchAllCategories();
  } else {
    toast.error(result.message);
  }
};



 
// Submit Category
const handleSubmit = async (e) => {
  e.preventDefault();

  // create normalized payload
  const payload = {
    ...data,
    categoryName: data.categoryName.trim().toLowerCase()
  };

  const response = await fetch(
    SummaryApi.addNewCategory.url,
    {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    }
  );

  const result = await response.json();

  if (result.success) {
    toast.success(result.message);

    setData({
      categoryName: "",
    
    });

    fetchAllCategories()

  } else {
    toast.error(result.message);
  }
}

useEffect(()=>{
  fetchAllCategories()
},[])

  return (
  <div className="min-h-screen bg-gray-100 p-6">

    <div className="max-w-5xl mx-auto space-y-8">

      {/* Add Category Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Add New Category
          </h2>

          <span className="text-sm bg-gray-200 px-3 py-1 rounded-full text-gray-600">
            Total: {allCategories.length}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-4">

          <input
            type="text"
            name="categoryName"
            placeholder="Enter category name"
            value={data.categoryName}
            onChange={handleOnChange}
            className="flex-1 border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition"
            required
          />

          <button
            className="bg-black text-white px-6 rounded-xl hover:bg-gray-800 transition duration-200"
          >
            Add
          </button>

        </form>

      </div>

      {/* Category List Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          All Categories
        </h3>

        {allCategories.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            No categories added yet
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allCategories.map((category) => (
              <div
                key={category._id}
                onClick={() => handleCategoryClick(category)}
                className="border-b-4 rounded-xl p-4 bg-gray-50 hover:shadow-2xl hover:bg-blue-600 text-gray-700 hover:text-white hover:border-white    transition duration-200 cursor-pointer"
              >
                <p className=" font-medium text-center capitalize">
                  {category.categoryName}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>

    {/* Edit/Delete Modal */}
    {openModal && (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">

          <h3 className="text-xl font-semibold mb-6 text-gray-800">
            Edit Category
          </h3>

          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-black"
          />

          <div className="flex justify-between gap-4">

            <button
              onClick={handleDeleteCategory}
              className="flex-1 bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition"
            >
              Delete
            </button>

            <button
              onClick={handleUpdateCategory}
              className="flex-1 bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
            >
              Update
            </button>

          </div>

          <button
            onClick={() => setOpenModal(false)}
            className="mt-4 w-full text-gray-500 hover:text-gray-700 text-sm"
          >
            Cancel
          </button>

        </div>

      </div>
    )}

  </div>
);
}

export default AddCategory
