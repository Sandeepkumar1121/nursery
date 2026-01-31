import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="h-[75vh] flex flex-col md:flex-row items-center ">
        <div className="w-full mb-12 md:mb-0 lg:w-3/6 flex flex-col items-center lg:items-start justify-center">
            <h1 className="text-4xl lg:text-6xl font-semibold text-green-700 text-center lg:text-left">
            Bringing nature&apos;s beauty to your home
            </h1>
            <p className="mt-4 text-xl text-green-600 text-center lg:text-left">&quot;Planting seeds today for a greener, brighter tomorrow.&quot; 🌱</p>
            <Link to="/all-products" className="mt-8">
                <button className="text-green-700 text-xl lg:text-2xl font-semibold border border-green-600 px-10 py-3 hover:bg-zinc-800 rounded-full">
                Shop Plants
                </button>
            </Link>
        </div>
        <div className="w-full lg:w-3/6 h-auto lg:h-[100%] flex justify-center items-center">
          <img src="./planting-removebg.png" className="w-full rounded" />
        </div>
    </div>
  )
}

export default Hero