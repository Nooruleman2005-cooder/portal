import React, { useState } from "react"
import axios from "axios"
import { useSearchParams } from "react-router-dom"
import { toast } from "react-toastify"

const ResetPassword = () => {

  const [searchParams] = useSearchParams()
  const token = searchParams.get("token")

  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const res = await axios.post(
        "http://localhost/Portal/backend/reset.php",
        { token, password }
      )

      if (res.data.status === "success") {
        toast.success(res.data.message)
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

        <h2 className="text-xl mb-4">Reset Password</h2>

        <input
          type="password"
          placeholder="New Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border mb-3"
        />

        <button className="w-full bg-black text-white p-2">
          Reset Password
        </button>

      </form>

    </div>
  )
}

export default ResetPassword