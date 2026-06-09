import React from 'react'
import errorimg from "../assets/rocket-icon.png"
import { Link } from 'react-router'
const ErrorPage = ({message = "Page not found", code = 404}) => {
  return (
    <div className='min-h-screen text-center flex flex-col items-center justify-center space-y-5'>
        <img src={errorimg} alt="rocket Icon" />
        <h1 className='text-4xl font-bold text-gray-700'>{message}</h1>
        <p className='text-[#21272A] md:w-2/5 w-full mx-auto'>Looks like you've ventured into uncharted space. The page you are trying to reach doesn't exist or has been moved. Let's get you back on track.</p>
        <Link to="/" className='mt-6 px-6 py-3 bg-green-500 text-white rounded-md shadow-md hover:bg-green-700 transition'>Go to Home Page</Link>
    </div>
  )
}

export default ErrorPage