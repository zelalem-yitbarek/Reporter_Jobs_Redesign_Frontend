"use client"
import React from 'react'
import {useState} from 'react'
import {Search,MapPin,Clock,Briefcase,ChevronRight,Star,Building2} from 'lucide-react'
import Navbar from '@/components/NavBar'
const page = () => {
  const [salary,setSalary]=useState([45000,55000])
  const jobs = [
    {
      id: 1,
      title: "Network Engineer",
      company: "Addis Ababa University",
      location: "Addis Ababa",
      type: "Onsite",
      category: "IT / Computer Science",
      posted: "2 hrs ago",
      date: "November 2 2025",
      logo: "/university.png", // Replace with your image
      description:
        "We are looking for experienced and technically skilled professionals to join our team as Network Engineers or Managers. The successful candidates will be responsible for the installation, operation, and maintenance, ensuring reliable and efficient performance of our Network infrastructure.",
    },
  ];
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="bg-white rouded-2xl p-5 shadow-sm md:col-span-1 h-fit">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-700">
              Filter
            </h2>
          </div>
        </aside>
      </div>
    </div>
    </>
  )
}

export default page