"use client";
import React from 'react'
import Navbar from '@/components/NavBar'
import { useState } from 'react'
import { Mail, Lock, User, Phone, Eye, EyeOff, Linkedin, Globe } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaLinkedin } from 'react-icons/fa';
import Footer from '@/components/footer';

const page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <>
      <Navbar />
      <div className="flex justify-center mt-32">
        <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-lg">
          <h2 className="text-2xl font-semibold text-center mb-4">Register</h2>
          <p className="text-gray-700 text-center mb-8">
            Create Account to Access
          </p>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-md p-3"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-md p-3"
            />
            {/* Phone Number */}
            <div className="flex border border-gray-300 rounded-md overflow-hidden">
              <span className="flex items-center gap-2 px-3 bg-gray-100 border-r border-gray-300">
                <img
                  src="https://flagcdn.com/w20/et.png"
                  alt="Ethiopia"
                  className="w-12 h-4 object-cover rounded-sm"
                />
                +251
              </span>
              <input
                type="text"
                placeholder="Your Phone"
                className="w-full p-3 rounded-r-md focus:outline-none"
              />
            </div>
            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password Here"
                className="w-full border border-gray-300 rounded-md p-3 pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password Here"
                className="w-full border border-gray-300 rounded-md p-3 pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <button className="w-full bg-red-700 text-white p-3 rounded-md hover:bg-red-800">
              Register
            </button>
          </form>
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-2 text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>
          <div className="flex gap-4">
            <button className="w-1/2 border border-gray-300 rounded-md p-3 flex justify-center items-center gap-2 hover:bg-gray-50">
              <FcGoogle className="h-12 w-12" />
              Register with Google
            </button>
            <button className="w-1/2 border border-gray-300 rounded-md p-3 flex justify-center items-center gap-2 hover:bg-gray-50">
              <FaLinkedin className="h-12 w-12" />
              Register with Linkedin
            </button>
          </div>
          <p className="text-left text-md mt-6">
            Already have an account?
            <a href="/login" className="text-red-700"> Login</a>
          </p>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default page