"use client"
import React from 'react'
import { motion } from "framer-motion"
import Image from "next/image"
import ethiotel from '../../public/Et-logo.png'
import safari from '../../public/Safaricom.jpg'
import arts from '../../public/ARTS_TV_World.png'
import ebc from '../../public/ebclogo.jpg'
import ebs from '../../public/ebs.jpg'
import bgi from '../../public/BGI.png'
import ena from '../../public/ena.png'
import cbe from '../../public/cbe.png'

const logos = [
  { src: ethiotel, alt: "Ethio Telecom" },
  { src: safari, alt: "Safaricom" },
  { src: arts, alt: "Arts" },
  { src: ebc, alt: "EBC" },
  { src: ebs, alt: "EBS" },
  { src: bgi, alt: "BGI" },
  { src: ena, alt: "ENA" },
  { src: cbe, alt: "Commercial Bank of Ethiopia" }
]

const doubledLogos = [...logos, ...logos]

const Trustedby = () => {
  return (
    <div className="w-full py-12 text-center">
      <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-10">Trusted By</h1>

      <div className="overflow-hidden w-full py-8 bg-gray-50">
        <motion.div
          className="flex gap-24 w-max items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear"
            }
          }}
        >
          {doubledLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-28 h-28 relative flex items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain p-2"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Trustedby
