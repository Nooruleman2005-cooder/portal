import React, { useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

const ForgotPassword = () => {

  const [email, setEmail] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const res = await axios.post("http://localhost/Portal/backend/forgot.php",
        {
          email
        })
  
      if (res.data.status === "success") {
        toast.success("Reset link sent check your email")
        navigate("/")
      } else {
        toast.error(res.data.message)
      }

    } catch (error) {
      toast.error("Server error")
    }
  }

  return (
    <div className="h-screen flex items-center justify-center">

      <form onSubmit={handleSubmit} className="w-[350px] p-5 shadow">

        <h2 className="text-xl mb-4">Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border mb-3"
        />

        <button className="w-full bg-black text-white p-2">
          Send Reset Link
        </button>

      </form>

    </div>
  )
}

export default ForgotPassword