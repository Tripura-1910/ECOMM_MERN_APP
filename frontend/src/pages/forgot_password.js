import { useState } from "react"
import { toast } from "react-toastify"
import SummaryApi from "../common"

const ForgotPassword = () => {

  const [email,setEmail] = useState("")
  const [loading,setLoading] = useState(false)

  const handleSubmit = async(e) => {
    e.preventDefault()

    try{

      setLoading(true)

      const response = await fetch(SummaryApi.forgotPassword.url,{
        method : SummaryApi.forgotPassword.method,
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({email})
      })

      const data = await response.json()

      if(data.success){
        toast.success(data.message)
        setEmail("")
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
          Forgot Password
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">

          <div>
            <label>Email :</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
              className="w-full p-2 border rounded mt-1"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 text-white py-2 rounded hover:bg-red-700"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

        </form>

      </div>

    </section>
  )
}

export default ForgotPassword