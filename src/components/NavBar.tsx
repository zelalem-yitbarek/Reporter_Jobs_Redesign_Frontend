"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-red-700">Reporter</span>
          <span className="text-lg font-semibold">JOBS</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/jobs">Jobs</Link>
          <Link href="/companies">Companies</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contactus">Contact Us</Link>
          <Link href="/register" className="text-gray-700">Create Account</Link>
          <Link href="/login">
          <button className="bg-red-700 text-white px-4 py-2 rounded-md hover:bg-red-800 cursor-pointer">
            Join
          </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-4 pb-4 text-sm font-medium">
          <Link href="#">Home</Link>
          <Link href="/jobs">Jobs</Link>
          <Link href="/companies">Companies</Link>
          <Link href="/blogs">Blog</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="register">Create Account</Link>
          <Link href="/login">
            <button className="bg-red-700 text-white px-4 py-2 rounded-md hover:bg-red-800">
            Join
          </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
