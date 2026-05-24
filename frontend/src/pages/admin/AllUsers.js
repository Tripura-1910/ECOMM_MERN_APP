import React, { useEffect, useState } from 'react'
import SummaryApi from '../../common'
import { toast } from 'react-toastify'
import moment from 'moment'
import { MdDeleteForever } from "react-icons/md"
import ChangeUserRole from '../../components/ChangeUserRole'
import { FaEdit } from "react-icons/fa";

const AllUsers = () => {

  const [allUsers, setAllUsers] = useState([])
  const [openUpdateRole, setOpenUpdateRole] = useState(false)
  const [updateUserDetails, setUpdateUserDetails] = useState({
    name : "",
    email : "",
    role : "",
    _id : "",
  })

  const fetchAllUsers = async () => {
    try {
      const fetchData = await fetch(SummaryApi.allUsers.url, {
        method: SummaryApi.allUsers.method,
        credentials: "include"
      })

      const dataResponse = await fetchData.json()

      if (dataResponse.success) {
        setAllUsers(dataResponse.data || [])
      } else {
        toast.error(dataResponse.message)
        setAllUsers([])
      }

    } catch (error) {
      toast.error("Failed to fetch users")
      setAllUsers([])
    }
  }

  console.log("all users", allUsers)

  useEffect(() => {
    fetchAllUsers()
  }, [])


  return (
    
     <div className='bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition'>
      <div>
        <h2 className='text-2xl font-semibold mb-5 text-center'>All Users</h2>
      </div>
       <div className='bg-white pb-5'>
        <table className='w-full userTable'>
          <thead>
            <tr className='bg-black text-white'>
              <th>Sr.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Created Date</th>
              <th>Edit</th>
            </tr>
          </thead>

          <tbody className='pb-4 bg-white'>
            {
              Array.isArray(allUsers) && allUsers.length > 0 ? (
                allUsers.map((el, index) => (
                  <tr key={el._id || index}>
                    <td>{index + 1}</td>
                    <td>{el.name}</td>
                    <td>{el.email}</td>
                    <td>{el.role}</td>
                    <td>
                      {moment(el?.createdAt).format('llll')}
                    </td>
                  
                    <td>
                      <button className="cursor-pointer bg-green-500 hover:bg-green-700 text-white py-1 px-3 rounded-md text-sm" 
                      onClick={() =>{
                        setUpdateUserDetails(el)
                        setOpenUpdateRole(true)
                      } }
                      
                      >
                      <FaEdit />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "10px" }}>
                    No Users Found
                  </td>
                </tr>
              )
            }
          </tbody>
        </table>

        {
          openUpdateRole && (
            <ChangeUserRole 
            onClose={() => setOpenUpdateRole(false)} 
            name={updateUserDetails.name}
            email={updateUserDetails.email}
            role={updateUserDetails.role}
            userId={updateUserDetails._id}
            callFunc={fetchAllUsers}
            />
          )
        }
        
        

      </div>
     </div>
   
  )
}

export default AllUsers
