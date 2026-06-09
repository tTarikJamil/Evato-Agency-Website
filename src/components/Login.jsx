import React, { useState } from "react";
import { FaGoogle, FaGithub, FaFacebook } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Swal from "sweetalert2";
const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [error,setError] = useState("")
  const navigate = useNavigate()

  const { loginWithEmail,GoogleLogin,FacebookLogin,GithubLogin } = useAuth();

  const onSubmit = async (data) => {
    try {
      await loginWithEmail(data.email, data.password);
      console.log("Log in successfully");
      Swal.fire({
        icon: "success",
        title: "Your work has been saved",
        draggable: true,
        timer: 1500,
      });
      setError("")
      navigate("/")
    } catch (error) {
      console.error("Failed to Login", error.message);
      setError("Failed to Login. Please provided correct password and email")
    }
  };

  const handleGoogle = async () =>{
    try {
        await GoogleLogin()
        navigate("/")
        
    } catch (error) {
        console.error("Failed to Login",error)
    }
  }

  const handleFacebook = async () =>{
    try {
        await FacebookLogin()
        navigate("/")
        
    } catch (error) {
        console.error("Failed to Login",error)
    }
  }

  const handleGithub = async () =>{
    try {
        await GithubLogin()
        navigate("/")
        
    } catch (error) {
        console.error("Failed to Login",error)
    }
  }



  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-5">
      <div className="w-full max-w-md p-8  space-y-6 shadow-md rounded-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          {" "}
          Please Login
        </h2>

        {/* registration from */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Email:{" "}
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
              type="email"
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2`}
            />
            {errors.email && (
              <p className="text-sm italic text-red-500 my-2">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 ">
              Password:{" "}
            </label>
            <input
              {...register("password", {
                required: "password is required",
                minLength: {
                  value: 8,
                  message: "Password must be 8 characters",
                },
              })}
              type="password"
              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 `}
            />
            {errors.password && (
              <p className="text-sm italic text-red-500 my-2">
                {errors.password.message}
              </p>
            )}
          </div>
          {error && <p className="text-sm italic text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 cursor-pointer"
          >
            Sign up{" "}
          </button>
        </form>
        {/* social login */}
        <div className="text-center space-y-4">
          <p className="text-gray-600"> Or-Login With </p>
          <div>
            <div className="flex flex-col sm:flex-row  justify-center  gap-4">
              <button onClick={handleGoogle} className="flex w-full  items-center px-4 py-2 space-x-2 text-white bg-red-500 rounded hover:bg-red-600">
                <FaGoogle />
                <span>Google</span>
              </button>
              <button onClick={handleGithub} className="flex w-full items-center px-4 py-2 space-x-2 text-white bg-gray-800 rounded hover:bg-gray-900">
                <FaGithub />
                <span>GitHub</span>
              </button>
              <button onClick={handleFacebook}
                className="flex w-full
                         items-center px-4 py-2 space-x-2 text-white bg-blue-500 rounded hover:bg-blue-600"
              >
                <FaFacebook />
                <span>Facebook</span>
              </button>
            </div>
          </div>
        </div>
        <p className="text-sm text-center text-gray-600">
          Do not have an account? Please{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
