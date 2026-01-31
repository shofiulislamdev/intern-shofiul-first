import React from 'react'
import logo from "../assets/logo.png"

import heart from "../assets/heart.png"
import heaart from "../assets/heaart.png"
import icon from "../assets/icon_set.png"

const Navbar = () => {
    return (
        <div className='py-[26px]'>
            <div className='container'>

                <div className='lg:flex items-center justify-between'>
                    <div>
                        <img className='mb-2' src={logo} alt="" />
                    </div>

                    <div className='md:ml-[106px]'>
                        <ul className='md:flex text-center  justify-center gap-x-5 font-secondary font-bold text-[16px] text-[#0A2C3D]'>
                            <li><a className='hover:text-[#80B500]' href="">Home</a></li>
                            <li><a className='hover:text-[#80B500]' href="">About</a></li>
                            <li><a className='hover:text-[#80B500]' href="">Shop</a></li>
                            <li><a className='hover:text-[#80B500]' href="">Pages</a></li>
                            <li><a className='hover:text-[#80B500]' href="">Blog</a></li>
                            <li><a className='hover:text-[#80B500]' href="">Contact</a></li>
                        </ul>
                    </div>

                    <div className='flex justify-center ml-[31px] gap-x-[19px]'>
                        <img className='h-fit mt-3' src={heart} alt="" />
                        <img src={icon} alt="" />
                        <img className='h-fit mt-3' src={heaart} alt="" />

                    </div>

                    <div className='flex justify-center lg:block'>
                        <button className='py-[16px] px-[30px]  bg-[#80B500] font-bold font-secondary text-[14px]'>GET A QUATE</button>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Navbar

