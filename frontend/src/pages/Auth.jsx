import React, { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

const Auth = () => {

    const navigate = useNavigate()
    const [isLogin, setIsLogin] = useState(false)
    const [loading, setLoading] = useState(false)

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

        setLoading(true)

        try {

            const url = isLogin
                ? "http://localhost/Portal/backend/login.php"
                : "http://localhost/Portal/backend/signup.php"

            const res = await axios.post(url, formData)

            console.log(res.data)

            if (res.data.status === "success") {

                toast.success(res.data.message)

                setFormData({
                    name: "",
                    email: "",
                    password: ""
                })

                if (isLogin) {
                    navigate("/dashboard")
                }

            } else {
                toast.error(res.data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error("Server error")
        }

        setLoading(false)
    }

    return (

        <div className="min-h-screen flex">

            {/* LEFT SIDE */}
            <div className="w-1/2 bg-black text-white flex flex-col justify-center px-20">

                <h1 className="text-5xl font-bold mb-4">
                    Portal System
                </h1>

                <p className="text-gray-300 text-lg">
                    Manage customers, invoices and quotations in one place.
                </p>

                <p className="mt-6 text-gray-400">
                    Simple • Fast • Professional
                </p>

            </div>

            {/* RIGHT SIDE */}
            <div className="w-1/2 flex items-center justify-center bg-gray-100">

                <div className="w-[380px]">

                    <h2 className="text-3xl font-bold mb-6 text-center">
                        {isLogin ? "Login" : "Create Account"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {!isLogin && (
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full p-3 border rounded-lg outline-none"
                            />
                        )}

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg outline-none"
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg outline-none"
                        />

                        {isLogin && (
                            <p
                                onClick={() => navigate("/forgot-password")}
                                className="text-right text-sm text-blue-600 cursor-pointer"
                            >
                                Forgot Password?
                            </p>
                        )}

                        <button
                            disabled={loading}
                            className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                        >
                            {loading
                                ? "Please wait..."
                                : isLogin
                                    ? "Login"
                                    : "Signup"}
                        </button>

                    </form>

                    <p className="text-center mt-4 text-sm">

                        {isLogin
                            ? "Don't have an account?"
                            : "Already have an account?"}

                        <button
                            className="text-blue-600 ml-2"
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? "Signup" : "Login"}
                        </button>

                    </p>

                </div>

            </div>

        </div>

    )
}

export default Auth