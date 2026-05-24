import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import SummaryApi from "../common"

const ResetPassword = () => {

  const { token } = useParams()
  const navigate = useNavigate()

  const [password,setPassword] = useState("")
  const [loading,setLoading] = useState(false)

  const handleSubmit = async(e) => {
    e.preventDefault()

    try{

      setLoading(true)

      const response = await fetch(`${SummaryApi.resetPassword.url}/${token}`,{
        method : SummaryApi.resetPassword.method,
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({
          newPassword : password
        })
      })

      const data = await response.json()

      if(data.success){
        toast.success(data.message)
        navigate("/login")
      }else{
        toast.error(data.message)
      }

    }catch(err){
      toast.error("Something went wrong")
    }

    setLoading(false)
  }

  return (
    <section className="min-h-[80vh] flex justify-center items-center">

      <div className="bg-white p-6 w-full max-w-md rounded shadow">

        <h2 className="text-2xl font-semibold text-center mb-5">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">

          <div>
            <label>New Password :</label>

            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
              className="w-full p-2 border rounded mt-1"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            {loading ? "Updating..." : "Change Password"}
          </button>

        </form>

      </div>

    </section>
  )
}

export default ResetPassword