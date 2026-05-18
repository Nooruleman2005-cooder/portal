import React, { useState } from 'react';
import axios from "axios";

const Signup = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await axios.post(
        "http://localhost/invoice-backend/signup.php",
        formData
      )

      console.log(res.data)

    } catch (error) {

      console.log(error)

    }

  }

  return (

    <div className="flex justify-center items-center h-screen">

      <form
        onSubmit={handleSubmit}
        className="w-[400px] shadow-lg p-6 rounded-xl"
      >

        <h1 className="text-3xl font-bold mb-5 text-center">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Name"
          name="name"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
        />

        <button className="w-full bg-black text-white p-3 rounded-lg">
          Signup
        </button>

      </form>

    </div>

  )
}

export default Signup