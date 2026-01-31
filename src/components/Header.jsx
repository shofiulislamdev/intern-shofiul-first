import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { MdMailOutline } from "react-icons/md";

import { LiaFlagUsaSolid } from "react-icons/lia";

import usa from "../assets/usa.png"




const Header = () => {
    return (
        <div className='bg-[#0A472E] py-[17px]'>
            <div className='container'>
                <div className='md:flex justify-between'>
                    <div className='flex items-center justify-center md:justify-self-start'>
                        <CiLocationOn className='text-[#80B500]' />
                        <p className='text-white font-secondary'>254 Lillian, Holbrook |</p>

                        <MdMailOutline className='text-[#80B500] ml-[3px]' />
                        <p className='text-white font-secondary'>info@santizex-site.com</p>

                    </div>

                    <div className='flex items-center justify-center md:justify-self-start'>
                        <p className='font-secondary text-[15px] text-white'>facebook - behance - interest</p>

                        <p className='ml-[30px] text-white/50'>|</p>

                        {/* <LiaFlagUsaSolid className='ml-[15px] rounded-[50%]'/> */}
                        <img className='ml-[15px] mr-1' src={usa} alt="" />
                        <p className='font-secondary text-[15px] text-white'>EN</p>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header
