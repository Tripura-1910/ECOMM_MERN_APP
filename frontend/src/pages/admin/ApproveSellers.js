import React, { useEffect, useState } from "react"
import SummaryApi from "../../common"
import { toast } from "react-toastify"

const ApproveSellers = () => {

  const [sellers,setSellers] = useState([])
  const [loading,setLoading] = useState(false)

  const fetchSellers = async () => {

    try{

      setLoading(true)

      const response = await fetch(
        SummaryApi.adminFetchAllSellers.url,
        {
          method: SummaryApi.adminFetchAllSellers.method,
          credentials:"include"
        }
      )

      const dataResponse = await response.json()

      if(dataResponse.success){
        setSellers(dataResponse.data || [])
      }

    }catch(error){
      console.log(error)
    }finally{
      setLoading(false)
    }

  }

  useEffect(()=>{
    fetchSellers()
  },[])


  const updateSellerStatus = async(id,status) => {

    try{

      const response = await fetch(
        `${SummaryApi.adminUpdateSellerStatus.url}/${id}`,
        {
          method: SummaryApi.adminUpdateSellerStatus.method,
          headers:{
            "Content-Type":"application/json"
          },
          credentials:"include",
          body:JSON.stringify({
            isSellerApproved: status
          })
        }
      )

      const data = await response.json()

      if(data.success){
        toast.success("Seller status updated")
        fetchSellers()
      }

    }catch(error){
      console.log(error)
    }

  }


  return (
    <div className="p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Seller Management
      </h2>

      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-100">
            <tr className="text-gray-600 text-sm">
              <th className="p-3">Profile</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>

            {loading && (
              <tr>
                <td colSpan="5" className="p-6 text-center">
                  Loading sellers...
                </td>
              </tr>
            )}

            {!loading && sellers.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No sellers found
                </td>
              </tr>
            )}

            {!loading && sellers.map((seller)=>(
              
              <tr key={seller._id} className="border-b hover:bg-gray-50">

                <td className="p-3">

                  {seller.profilePic ? (
                    <img
                      src={seller.profilePic}
                      alt={seller.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                      👤
                    </div>
                  )}

                </td>

                <td className="p-3 font-medium">
                  {seller.name}
                </td>

                <td className="p-3">
                  {seller.email}
                </td>

                <td className="p-3">

                  {seller.isSellerApproved ? (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                      Approved
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                      Pending
                    </span>
                  )}

                </td>

                <td className="p-3 flex gap-2">

                  {!seller.isSellerApproved && (
                    <button
                      onClick={()=>updateSellerStatus(seller._id,true)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                    >
                      Approve
                    </button>
                  )}

                  {seller.isSellerApproved && (
                    <button
                      onClick={()=>updateSellerStatus(seller._id,false)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                    >
                      Revoke
                    </button>
                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default ApproveSellers