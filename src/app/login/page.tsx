"use client";
import React, { useState } from "react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/footer";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

const Page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    const dummyEmail = "zelalemyitbarek80@gmail.com";
    const dummyPassword = "Zelalem1234&&";
    if (email === dummyEmail && password === dummyPassword) {
      router.push("/dashboard");
    } else {
      alert("Invalid credentials. Try user@example.com / 123456");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">
          <h2 className="text-center text-2xl font-semibold text-black">Login</h2>
          <p className="text-center text-gray-600 mt-1 mb-6">
            Please Login to Access
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <div className="flex items-center border rounded-md px-3 py-2">
              <Mail className="text-gray-600 mr-2" />
              <input
                type="email"
                placeholder="Please Type Your Email"
                className="flex-1 outline-none text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Input */}
            <div className="flex items-center border rounded-md px-3 py-2">
              <Lock className="text-gray-600 mr-2" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password Please"
                className="flex-1 outline-none text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {showPassword ? (
                <EyeOff
                  className="text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                  size={18}
                />
              ) : (
                <Eye
                  className="text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                  size={18}
                />
              )}
            </div>

            {/* Forget Password */}
            <div className="flex justify-end text-sm">
              <a
                href="/resetpassword"
                className="text-gray-500 hover:text-red-700"
              >
                Forget Password
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-red-700 hover:bg-red-800 text-white py-2 rounded-md transition cursor-pointer"
            >
              Login
            </button>
          </form>

          {/* Register Link */}
          <p className="text-left mt-6 text-gray-800 text-sm">
            Don't Have An Account?{" "}
            <a href="/register" className="text-red-700">
              Register
            </a>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Page;
