import React, { useState } from 'react'

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = (e) => {

    e.preventDefault()

    console.log(formData)

  }

  return (

    <div className="flex justify-center items-center h-screen">

      <form
        onSubmit={handleSubmit}
        className="w-[400px] shadow-lg p-6 rounded-xl"
      >

        <h1 className="text-3xl font-bold mb-5 text-center">
          Login
        </h1>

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
          Login
        </button>

      </form>

    </div>

  )
}

export default Login