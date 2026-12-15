import logo from '../assets/logo.svg'
import smlogo from '../assets/sm-logo.svg'
import { Search, Camera, Mic, Gem, Store, Heart, UserRound, ShoppingBag } from 'lucide-react'
import jewllery from '../assets/jewllery.svg'
import gold from '../assets/gold.svg'
import diamond from '../assets/diamond.svg'
import earings from '../assets/earrings.svg'
import dailywear from '../assets/dailywear.svg'
import gemstone from '../assets/gemstone.webp'
import wedding from '../assets/wedding.svg'
import gift from '../assets/gifting.svg'
import under from '../assets/rings.svg'
import more from '../assets/tanishq-logo.svg'
import { Menu, X, MoveUpRight } from "lucide-react";
import { useState } from "react";
import goldimg from '../assets/jewellery/gold-page-desktop.webp'
import alljewel from '../assets/jewellery/all-jew-menu-bottom.webp'

import jewllerys from '../assets/jewellery/1.webp'
import ring from '../assets/jewellery/2.webp'
import nosepin from '../assets/jewellery/3.webp'
import bangle from '../assets/jewellery/4.webp'
import earing from '../assets/jewellery/5.webp'
import mangalsutra from '../assets/jewellery/6.webp'
import necklace from '../assets/jewellery/7.webp'
import bracelate from '../assets/jewellery/8.webp'
import pendent from '../assets/jewellery/9.webp'
import chain from '../assets/jewellery/10.webp'
import necklaceset from '../assets/jewellery/11.webp'
import set from '../assets/jewellery/12.webp'


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);

    const categories = [
        { img: jewllery, title: "All Jewellery" },
        { img: gold, title: "Gold" },
        { img: diamond, title: "Diamond" },
        { img: earings, title: "Earrings" },
        { img: dailywear, title: "Daily Wear" },
        { img: gemstone, title: "Gemstone" },
        { img: wedding, title: "Wedding" },
        { img: gift, title: "Gifting" },
        { img: under, title: "Under 50K" },
        { img: more, title: "More" },
    ];


    return (
        <>
            <header className="w-full bg-white px-4 sm:px-6 lg:px-0 pb-3">

                {/*  DESKTOP HEADER  */}
                <div className=" hidden lg:flex fixed top-0 z-50 items-center justify-center gap-40 w-full bg-white py-2 ">
                    {/* Logo */}
                    <img
                        src={logo}
                        alt="Logo"
                        className="h-16 w-16 lg:h-20 lg:w-20 object-contain shrink-0"
                    />

                    {/* Search Bar */}
                    <div className="flex-1 max-w-xl">
                        <div className="border border-gray-300 rounded-full p-3  flex items-center gap-4">

                            <Search size={21} strokeWidth={1} className="text-red-900 shrink-0" />

                            <input
                                type="text"
                                placeholder="Search for gold Jewellery"
                                className="flex-1 min-w-0 focus:outline-none"
                            />

                            <Camera size={21} strokeWidth={1} className="text-red-900 cursor-pointer shrink-0" />

                            <Mic size={21} strokeWidth={1} className="text-red-900 cursor-pointer shrink-0" />

                        </div>
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-4 lg:gap-5 text-red-900 shrink-0">

                        <Gem size={22} strokeWidth={1} />
                        <Store size={22} strokeWidth={1} />
                        <Heart size={22} strokeWidth={1} />
                        <UserRound size={22} strokeWidth={1} />
                        <ShoppingBag size={22} strokeWidth={1} />

                    </div>

                </div>


                {/* ================= MOBILE HEADER ================= */}
                <div className="fixed top-0 left-0 z-[100] bg-white w-full px-4 pb-3 shadow-xl">

                    {/* Mobile header */}
                    <div className="flex lg:hidden items-center">

                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="text-red-900"
                        >
                            {menuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>

                        <img
                            src={smlogo}
                            alt="Logo"
                            className="h-18 w-18 object-contain ms-2"
                        />

                        <div className="flex items-center gap-3 text-red-900 ml-auto">
                            <Store size={21} />
                            <Heart size={21} />
                            <UserRound size={21} className="hidden md:block" />
                            <ShoppingBag size={21} />
                        </div>

                    </div>

                    {/* Mobile search */}
                    <div className="flex lg:hidden mt-3 border border-gray-300 rounded-xl px-3 py-4 items-center gap-3">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search for gold Jewellery"
                            className="flex-1 min-w-0 focus:outline-none text-sm"
                        />
                        <Camera size={20} />
                        <Mic size={20} />
                    </div>

                    {/* Expandable mobile menu */}
                    {menuOpen && (
                        <div className="lg:hidden mt-4 border-t border-gray-200 py-3 bg-white max-h-[70vh] overflow-y-auto">

                            {categories.map((item, index) => (
                                <div
                                    key={index}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center gap-3 p-3 border-b border-gray-100 cursor-pointer"
                                >
                                    <img
                                        src={item.img}
                                        alt=""
                                        className="h-7 w-7 object-contain"
                                    />
                                    <span className="text-sm text-gray-800">
                                        {item.title}
                                    </span>
                                </div>
                            ))}

                        </div>
                    )}

                </div>

                {/* ================= DESKTOP CATEGORY NAVIGATION ================= */}

                <div
                    className="relative"
                    onMouseLeave={() => setActiveMenu(null)}
                >
                    <nav className="hidden lg:block mt-25">

                        <div className="flex items-center justify-center gap-5 lg:gap-8">

                            {categories.map((item, index) => (
                                <div
                                    key={index}
                                    onMouseEnter={() => setActiveMenu(item.title)}
                                    className={`flex items-center gap-2 cursor-pointer whitespace-nowrap text-md py-3
                        ${activeMenu === item.title
                                            ? "text-[#800d19] font-semibold border-b-2 border-[#800d19]"
                                            : ""
                                        }`}
                                >
                                    <img
                                        src={item.img}
                                        alt=""
                                        className="h-5 w-5 object-contain"
                                    />

                                    {item.title}
                                </div>
                            ))}

                        </div>

                    </nav>


                    {/* ALL JEWELLERY MENU */}
                    {activeMenu === "All Jewellery" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex">
                            <div className='flex flex-col gap-5 ps-10 pe-20 py-4 text-xl border border-gray-200'>
                                <div className='  flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl hover:border hover:border-[#E5D4D9] hover:bg-[#F3E8E9] hover:text-red-900 hover:font-semibold'>Category</div>
                                <div className='  flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl hover:border hover:border-[#E5D4D9] hover:bg-[#F3E8E9] hover:text-red-900 hover:font-semibold'>Price</div>
                                <div className='  flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl hover:border hover:border-[#E5D4D9] hover:bg-[#F3E8E9] hover:text-red-900 hover:font-semibold'>Occasion</div>
                                <div className='  flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl hover:border hover:border-[#E5D4D9] hover:bg-[#F3E8E9] hover:text-red-900 hover:font-semibold'>Gender</div>
                            </div>
                            <div className=' w-230 h-115'>
                                <div className='grid grid-cols-3'>
                                    <div className=' border-y border-r border-y-gray-200 border-r-gray-200 flex flex-col items-center justify-center'>
                                        <div className='flex flex-col gap-4 py-8'>
                                            <div className=' group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><img src={jewllerys} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />All Jewellery</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={ring} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Finger Rings</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={nosepin} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Nose Pin</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={bangle} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Bangles</div>
                                        </div>

                                    </div>
                                    <div className='border-y border-r border-y-gray-200 border-r-gray-200 flex flex-col items-center justify-center'>
                                        <div className='flex flex-col gap-4 py-8'>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={earing} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Earings</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={mangalsutra} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Mangalsutra</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={necklace} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Necklace </div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={bracelate} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Braceltes</div>
                                        </div>
                                    </div>
                                    <div className='border-y border-y-gray-200  flex flex-col items-center justify-center'>
                                        <div className='flex flex-col gap-4 py-8'>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={pendent} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Pendants</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={chain} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Chains</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><img src={necklaceset} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' />Necklace Set</div>
                                            <div className='group flex gap-2 hover:bg-gray-200 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer '><img src={set} alt="" className='h-10 w-10 rounded-full border border-transparent  group-hover:border-red-900' /><span className='w-22'>Pendants & Earring Set </span></div>
                                        </div>
                                    </div>

                                </div>
                                <div className='p-5 rounded-xl '>
                                    <div className='bg-[#F3E8E9] w-full flex relative'>
                                        <img src={alljewel} alt="" />
                                        <div>
                                            <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                            <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                        </div>
                                        <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                    </div>
                                </div>

                            </div>

                            <div className='border-y  border-x border-x-gray-200  border-y-gray-200'>
                                <div className='h-full w-full p-5 '>
                                    <img src={goldimg} alt="" className='rounded-2xl ' />
                                    <span className='text-2xl mt-5'>Discover Timeless crafted Gold Jewellery</span>
                                    <div className='text-red-900 w-50 '>
                                        <a href="" className='flex  gap-2 relative underline'><span >Explore More </span> <MoveUpRight size={16} className='absolute bottom-1 left-24' /></a></div></div>
                            </div>
                        </div>
                    )}


                    {/* GOLD MENU */}
                    {activeMenu === "Gold" && (
                        <div className="absolute top-full left-0 z-50 w-full bg-white shadow-xl">

                        </div>
                    )}


                    {/* DIAMOND MENU */}
                    {activeMenu === "Diamond" && (
                        <div className="absolute top-full left-0 z-50 w-full bg-white shadow-xl">

                        </div>
                    )}

                </div>

                {/* ================= MOBILE EXPANDABLE MENU =================

                {menuOpen && (

                    <div className="md:hidden mt-4 border-t border-gray-200 py-3 z-100">

                        <div className="flex flex-col">

                            {categories.map((item, index) => (

                                <div
                                    key={index}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center gap-3 p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50"
                                >

                                    <img
                                        src={item.img}
                                        alt=""
                                        className="h-7 w-7 object-contain"
                                    />

                                    <span className="text-sm text-gray-800">
                                        {item.title}
                                    </span>

                                </div>

                            ))}

                            
                            <div className="flex items-center justify-around py-5 text-red-900">

                                <div className="flex flex-col items-center gap-1">
                                    <Gem size={22} strokeWidth={1} />
                                    <span className="text-xs text-gray-700">Gold</span>
                                </div>

                                <div className="flex flex-col items-center gap-1">
                                    <Store size={22} strokeWidth={1} />
                                    <span className="text-xs text-gray-700">Store</span>
                                </div>

                                <div className="flex flex-col items-center gap-1">
                                    <UserRound size={22} strokeWidth={1} />
                                    <span className="text-xs text-gray-700">Account</span>
                                </div>

                            </div>

                        </div>

                    </div>

                )} */}

            </header>

        </>
    )
}

export default Navbar
