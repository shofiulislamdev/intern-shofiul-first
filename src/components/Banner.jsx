import React from 'react'

import apple from "../assets/apple.png"
import { FaArrowRightLong } from "react-icons/fa6";

import ada from "../assets/ada.png"

import sideban from "../assets/sideban.png"


const Banner = () => {
    return (
        <div className='bg-[#F7F5EB] py-[119px] relative'>
            <div className='container lg:flex'>

                <div className='ml-[20%] lg:ml-0'>
                    <div className='flex items-center'>
                        <img  src={apple} alt="" />
                        <p className=' flex justify-center block font-secondary text-[18px] text-[#232323]'>100% genuine Products</p>
                    </div>

                    <div className='font-bold font-primary text-[70px] text-[#232323]'>
                        <h1>Tasty & Healthy </h1>
                        <p>organic Food</p>

                    </div>

                    <button className='py-[17px] px-[30px] bg-[#80B500] mt-[35px] flex items-center text-[15px] text-white font-secondary'>Explore Products <FaArrowRightLong className='ml-1' />
                    </button>
                </div>

                <div className='mt-7 lg:mt-0'>
                    <img src={ada} alt="" />
                </div>


            </div>

            <div className='absolute top-0 left-0 hidden lg:block'>
                <img className='' src={sideban} alt="" />
            </div>
        </div>
    )
}

export default Banner
