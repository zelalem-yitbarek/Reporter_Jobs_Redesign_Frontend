"use client"
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import HeroImage from '../../public/searchimage.jpg'

const Hero = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-4">
            {/* LEFT SIDE: TEXT + SEARCH BAR */}
            <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className='flex-1 text-center md:text-left'
            >
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-8">
                    The <span className='text-red-700'>Right Place</span><br /> to find<span className="text-red-700"> job</span>
                </h1>
                <p className="mt-12 text-gray-700 text-lg">
                    Connecting Peoples with opportunities
                </p>

                {/* Search Bar */}
                <div className="mt-8 flex justify-center md:justify-start">
                    <div className="w-full max-w-2xl bg-white shadow-md rounded-xl flex flex-col md:flex-row items-center justify-between gap-2 p-4">
                        <div className="flex-1 text-center md:text-left">
                            <p className="text-sm text-gray-500">Location</p>
                            <p className="font-semibold">Addis Ababa</p>
                        </div>
                        <div className="flex-1 text-center md:text-left border-t md:border-t-0 md:border-l border-gray-200 md:pl-4 pt-3 md:pt-0">
                            <p className="text-sm text-gray-500">Job Title</p>
                            <p className="font-semibold">Graphic Designer</p>
                        </div>
                        <div className="flex-1 text-center md:text-left border-t md:border-t-0 md:border-l border-gray-200 md:pl-4 pt-3 md:pt-0">
                            <p className="text-sm text-gray-500">Salary</p>
                            <p className="font-semibold">8000 Etb</p>
                        </div>
                        <button className="bg-red-700 text-white px-6 py-2 rounded-md hover:bg-red-800">
                            Search
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* RIGHT SIDE: IMAGE WITH MOTION */}
            <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="flex-1 flex justify-center md:justify-end"
            >
                <Image
                    src={HeroImage}
                    alt="Hero"
                    className="w-full max-w-md rounded-2xl  object-cover"
                    priority
                />
            </motion.div>
        </section>
    )
}

export default Hero
