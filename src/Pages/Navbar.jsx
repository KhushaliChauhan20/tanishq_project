import logo from '../assets/logo.svg'
import smlogo from '../assets/sm-logo.svg'
import { Search, Camera, Mic, Gem, Store, Heart, UserRound, ShoppingBag, ChevronLeft, MessagesSquare, Lock, CircleUserRound } from 'lucide-react'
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
import { Menu, X, MoveUpRight, ChevronRight, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import goldimg from '../assets/jewellery/gold-page-desktop.webp'
import alljewel from '../assets/jewellery/all-jew-menu-bottom.webp'
import loginbg from '../assets/login/login-star-group.svg'
import ribbon from '../assets/login/login-ribbon-bg.svg'
import box from '../assets/login/first-screen.webp'
import encircle from '../assets/login/login-encircle.svg'
import wishlist from '../assets/login/login-wishlist.svg'
import shopping from '../assets/login/login-shopping.svg'
import goldBanner from '../assets/mobile/rivaah-gold-mobile.webp'
import festiveBanner from '../assets/mobile/festive-picks-mobile.webp'
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";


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

import price1 from '../assets/jewellery/price/1.webp'
import price2 from '../assets/jewellery/price/2.webp'
import price3 from '../assets/jewellery/price/3.webp'
import price4 from '../assets/jewellery/price/4.webp'

import officeware from '../assets/jewellery/occasion/1.webp'
import mordernware from '../assets/jewellery/occasion/2.webp'
import casualware from '../assets/jewellery/occasion/3.webp'
import traditionalware from '../assets/jewellery/occasion/4.webp'

import women from '../assets/jewellery/Gender/women.webp'
import men from '../assets/jewellery/Gender/men.webp'
import kids from '../assets/jewellery/Gender/kids.webp'

import rivaahgold from '../assets/gold/rivaah-gold-desktop.webp'
import goldbottom from '../assets/gold/gold-menu-bottom.webp'
import dxcdesktop from '../assets/diamond/dxc-desktop.webp'
import diamondbottom from '../assets/diamond/diamond-bottom.webp'
import earringsbottom from '../assets/earrings/earrings-bottom.webp'
import under1 from '../assets/dailywear/under-50.webp'
import dailywearbottom from '../assets/dailywear/dailywear-bottom.webp'
import gemstonedesktop from '../assets/gemstone/gemstone-desktop.webp'
import { Link, useNavigate } from "react-router-dom";
import ticket from '../assets/mobile/subtract-background.svg'
import bags from '../assets/mobile/promotion-slot-icon.svg'

const Navbar = () => {
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        setIsLoggedIn(!!userId);
    }, []);

    const [cartCount, setCartCount] = useState(0);
    useEffect(() => {
        const fetchCartCount = async () => {
            const userId = localStorage.getItem("userId");

            if (!userId) {
                setCartCount(0);
                return;
            }

            try {
                const response = await fetch(
                    `http://localhost:5000/api/cart/${userId}`
                );

                const data = await response.json();

                if (response.ok) {
                    const totalQuantity = (data.items || []).reduce(
                        (total, item) => total + item.quantity,
                        0
                    );

                    setCartCount(totalQuantity);
                }
            } catch (error) {
                console.log("Cart count error:", error);
            }
        };

        fetchCartCount();

        window.addEventListener("cartUpdated", fetchCartCount);

        return () => {
            window.removeEventListener("cartUpdated", fetchCartCount);
        };
    }, []);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const handleLogin = async () => {
        try {
            setMessage("");

            const response = await fetch(
                "http://localhost:5000/api/users/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("userId", data.user.id);
                localStorage.setItem("user", JSON.stringify(data.user));

                setIsLoggedIn(true);
                setPassword("");
                setlogin(false);
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.error("Login error:", error);
            alert("Unable to connect to server");
        }
    };

    const [login, setlogin] = useState(false)
    const [mobile, setMobile] = useState("");
    const [userMenu, setUserMenu] = useState(false);

    const images = import.meta.glob(
        "../assets/**/*.{webp,png,jpg,svg}",
        {
            eager: true,
            import: "default"
        }
    );

    const searchTexts = [
        "gold jewellery",
        "diamond rings",
        "mangalsutra",
        "earrings",
        "necklaces"
    ];

    const [placeholderIndex, setPlaceholderIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPlaceholderIndex((prev) => (prev + 1) % searchTexts.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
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

    const categories1 = [
        {
            title: "All Jewellery",
            img: jewllery,
            subCategories: [
                "All Jewellery",
                "Earrings",
                "Pendants",
                "Finger Rings",
                "Mangalsutra",
                "Chains",
                "Nose Pin",
                "Necklaces",
                "Necklace Set",
                "Bangles",
                "Bracelets",
                "Pendants & Earring Set"
            ],
            banner: festiveBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Casual Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Gold",
            img: gold,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Diamond",
            img: diamond,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Earrings",
            img: earings,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Daily Wear",
            img: dailywear,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Gemstone",
            img: gemstone,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Wedding",
            img: wedding,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Gifting",
            img: gift,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "Under 50K",
            img: under,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        },
        {
            title: "More",
            img: more,
            subCategories: ["Gold Earrings", "Gold Rings", "Gold Chains"],
            banner: goldBanner,
            prices: ["<25K", "25K-50K", "50K-1L", "1L & Above"],
            occasions: ["Office Wear", "Modern Wear", "Traditional Wear"],
            genders: ["Women", "Men", "Kids & Teens"]
        }

    ];

    const [activeSubMenu, setActiveSubMenu] = useState("Category");
    return (
        <>
            <header className="w-full bg-white px-4 sm:px-6 lg:px-0 ">

                {/*  DESKTOP HEADER  */}
                <div className=" hidden lg:flex fixed top-0 z-50 items-center justify-center gap-36 w-full bg-white pt-2 ">
                    {/* Logo */}
                    <Link to="/" ><img
                        src={logo}
                        alt="Logo"
                        className="h-16 w-16 lg:h-18 lg:w-18 object-contain shrink-0"
                    /></Link>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-xl">
                        <div className="border border-gray-300 rounded-full px-3 py-2 flex items-center gap-4 ">

                            <Search size={21} strokeWidth={1} className="text-red-900 shrink-0" />

                            <div className="flex-1 min-w-0 relative h-6 overflow-hidden">

                                <input
                                    type="text"
                                    placeholder=" Search for"
                                    className="absolute inset-0 w-full bg-transparent focus:outline-none z-10 text-gray-400"
                                />

                                <div className="absolute inset-0">

                                    {searchTexts.map((text, index) => (
                                        <div
                                            key={index}
                                            className={`absolute inset-0 flex items-center transition-all duration-500 ease-in-out  ${index === placeholderIndex
                                                ? "translate-y-0 opacity-100"
                                                : index === (placeholderIndex - 1 + searchTexts.length) % searchTexts.length
                                                    ? "-translate-y-full opacity-0"
                                                    : "translate-y-full opacity-0"
                                                }`}
                                        >
                                            <span className="text-gray-300 text-sm ms-19 ">
                                                {text}
                                            </span>
                                        </div>
                                    ))}

                                </div>

                            </div>
                            <Camera size={21} strokeWidth={1} className="text-red-900 cursor-pointer shrink-0" />

                            <Mic size={21} strokeWidth={1} className="text-red-900 cursor-pointer shrink-0" />

                        </div>
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-4 lg:gap-8 text-red-900 shrink-0">

                        <div title=''><Gem size={22} strokeWidth={1} /></div>
                        <Store size={22} strokeWidth={1} />
                        <Link to="/wishlist" className="relative">
                            <Heart size={23} />
                        </Link>
                        <div
                            className="relative hidden md:block"
                            onMouseEnter={() => setUserMenu(true)}
                            onMouseLeave={() => setUserMenu(false)}
                        >
                            <UserRound size={21} className="cursor-pointer hover:border-b-2 border-red-900" />

                            {userMenu && (
                                <div className="absolute -right-30 top-3 z-50 mt-3 w-60 rounded-xl bg-white p-3 shadow-xl ">
                                    <div className='flex flex-col gap-2 '>
                                        <div className='group flex gap-1 border border-transparent hover:bg-[#F3E8E9] hover:border-red-900 h-13 w-full justify-start px-5 items-center rounded-xl cursor-pointer text-lg text-black hover:text-red-900'>

                                            <div>
                                                {isLoggedIn ? (
                                                    <button onClick={() => navigate("/profile")} className='flex gap-2 justify-center items-center'>
                                                       <CircleUserRound size={25} strokeWidth={1}  /> View Profile
                                                    </button>
                                                ) : (
                                                    <button onClick={() => setlogin(true)} className='flex gap-2 justify-center items-center'>
                                                        <span><img src={gift} /></span>Login / Register
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <div className='group flex gap-2 border border-transparent hover:bg-[#F3E8E9] hover:border-red-900 h-13 w-full justify-start px-5 items-center rounded-xl  cursor-pointer text-lg text-black hover:text-red-900'><MessagesSquare strokeWidth={1} color='black' className='h-7 w-7 ' />Contact Us</div>
                                    </div>
                                </div>
                            )}
                            {login && (
                                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-3 md:p-6">

                                    {/* MAIN POPUP */}
                                    <div className="relative flex w-full max-w-[1090px] flex-col gap-5 rounded-xl bg-[#FFF1DB] md:flex-row md:gap-7 md:p-8">

                                        {/* CLOSE BUTTON */}
                                        <button
                                            onClick={() => setlogin(false)}
                                            className="absolute right-4 top-3 z-20 text-3xl text-gray-700 hover:text-black"
                                        >
                                            <X />
                                        </button>

                                        {/* LEFT PROMOTIONAL SECTION */}
                                        <div className="hidden w-1/2 flex-col items-center justify-between rounded-2xl border border-[#D9B987] p-6 md:flex ms-9">
                                            <img src={loginbg} alt="" className='relative' />
                                            <div className='absolute'>
                                                {/* PROMO IMAGE */}
                                                <div className="flex h-fit w-fit items-center justify-center rounded-full p-3 bg-gradient-to-t from-white to-[#F2D2BD]">
                                                    <div className='border border-[#F2D2BD] rounded-full p-1'><img
                                                        src={box}
                                                        alt="Tanishq welcome offer"
                                                        className=" h-full w-full object-contain"
                                                    /></div>
                                                </div>

                                                {/* OFFER TEXT */}
                                                <div className='absolute top-40 -left-10 w-80'>
                                                    <img src={ribbon} alt="" className='w-70 relative' />
                                                    <div className="text-center absolute left-15 top-4">

                                                        <p className="text-md text-gray-600 leading-[13px]">
                                                            On your first order get
                                                        </p>

                                                        <h2 className="font-['Fraunces'] text-3xl font-bold text-[#80520E]">
                                                            ₹500 <span className="text-2xl font-normal">off</span>
                                                        </h2>

                                                        <h3 className="mt-8 font-['Fraunces'] text-[22px] text-[#A47732]">
                                                            And other benefits
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* BENEFITS */}
                                            <div className="mt-10 absolute bottom-12 left-19 flex  flex-wrap  gap-5 text-xs text-gray-500 ">
                                                <span className='flex gap-1 justify-center items-center tracking-wide text-[12px] '><img src={encircle} alt="" className='w-5' /> Encircle & Tata Neu coins</span>
                                                <span className='flex gap-1 justify-center items-center tracking-wide text-[12px]'><img src={wishlist} alt="" /> Unlock wishlist</span>
                                                <span className='flex gap-1 justify-center items-center tracking-wide text-[12px]'><img src={shopping} alt="" /> Personalized shopping</span>
                                            </div>

                                        </div>

                                        {/* RIGHT LOGIN SECTION */}
                                        <div className="flex min-h-[350px] w-full flex-col justify-between rounded-2xl bg-white p-7 shadow-lg md:min-h-[355px] md:w-1/2 md:p-9 me-10">

                                            {/* HEADING */}
                                            <div>
                                                <h2 className="font-['Fraunces'] text-2xl font-bold text-gray-700">
                                                    Welcome to Tanishq!
                                                </h2>

                                                <p className="mt-1 text-sm text-gray-600">
                                                    Login/Signup to get exclusive Tanishq privileges
                                                </p>
                                            </div>

                                            {/* MOBILE INPUT AND BUTTON */}
                                            <div>
                                                {/* <div className="my-8 flex w-full items-center rounded-full border border-gray-300 p-1">

                                                    <div className="flex items-center gap-2 border-r px-3 py-3 border-gray-200">
                                                        <span className="text-xl"><img src={india} alt="" className='h-5 w-5 ' /></span>
                                                        <span className="text-gray-500"><ChevronDown /></span>
                                                    </div>

                                                    <input
                                                        type="tel"
                                                        maxLength={10}
                                                        value={mobile}
                                                        onChange={(e) => {
                                                            setMobile(e.target.value.replace(/\D/g, ""));
                                                        }}
                                                        placeholder="Enter mobile number"
                                                        required
                                                        className="min-w-0 flex-1 px-3 text-sm outline-none text-gray-500" />

                                                    <button
                                                        disabled={mobile.length !== 10}
                                                        className="rounded-full bg-[#A95C68] px-10 py-4 text-sm text-white transition disabled:cursor-not-allowed disabled:opacity-80">
                                                        Request OTP
                                                    </button>

                                                </div> */}
                                                <div className="mt-4 my-1 flex w-full items-center rounded-full border border-gray-300 p-1">

                                                    <div className="flex items-center border-r border-gray-200 px-3 py-3">
                                                        <span className="text-gray-500">
                                                            <UserRound size={15} />
                                                        </span>
                                                    </div>

                                                    <input
                                                        type="text"
                                                        value={username}
                                                        onChange={(e) => setUsername(e.target.value)}
                                                        placeholder="Enter username"
                                                        required
                                                        className="min-w-0 flex-1 px-3 text-sm outline-none text-gray-500"
                                                    />
                                                </div>

                                                <div className="my-4 flex w-full items-center rounded-full border border-gray-300 p-1">

                                                    <div className="flex items-center border-r border-gray-200 px-3 py-3">
                                                        <span className="text-gray-500">
                                                            <Lock size={15} />
                                                        </span>
                                                    </div>

                                                    <input
                                                        type="password"
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                        placeholder="Enter password"
                                                        required
                                                        className="min-w-0 flex-1 px-3 text-sm outline-none text-gray-500"
                                                    />
                                                </div>
                                                {message && (
                                                    <p
                                                        className={`text-center text-sm mt-2 ${messageType === "success"
                                                            ? "text-green-600"
                                                            : "text-red-600"
                                                            }`}
                                                    >
                                                        {message}
                                                    </p>
                                                )}
                                                <div className="w-full flex justify-center items-center mt-3">
                                                    <button
                                                        type="button"
                                                        disabled={!username.trim() || !password}
                                                        onClick={handleLogin}
                                                        className="rounded-full bg-[#A95C68] px-13 py-2 text-md text-white transition disabled:cursor-not-allowed disabled:opacity-80" >
                                                        Login
                                                    </button>
                                                </div>

                                            </div>
                                            {/* TERMS */}
                                            <p className="text-center text-xs text-gray-500 tracking-wider mt-4">
                                                By continuing, I agree to
                                                <a href="#" className="mx-1 text-[#873D47] underline">
                                                    Terms of Use
                                                </a>
                                                &
                                                <a href="#" className="ml-1 text-[#873D47] underline">
                                                    Privacy Notice
                                                </a>
                                            </p>

                                        </div>

                                    </div>
                                </div>
                            )}
                        </div>
                        <Link to="/cart" className="flex relative" title="Cart">
                            <ShoppingBag size={22} strokeWidth={1} />

                            <sup className="absolute left-4 bg-red-900 h-4 w-4 rounded-full text-white flex justify-center items-center text-xs">
                                {cartCount}
                            </sup>
                        </Link>

                    </div>

                </div>


                {/* ================= MOBILE HEADER ================= */}
                <div className="fixed top-0 left-0 z-[100] bg-white w-full px-4 pb-2 shadow-xl">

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
                            <Link to="/cart" className="flex relative" title="Cart">
                                <ShoppingBag size={22} strokeWidth={2} />

                                <sup className="absolute left-4 bg-red-900 h-4 w-4 rounded-full text-white flex justify-center items-center text-xs">
                                    {cartCount}
                                </sup>
                            </Link>
                        </div>

                    </div>

                    {/* Mobile search */}
                    <div className="flex lg:hidden border border-gray-300 rounded-xl px-3 py-3 items-center gap-3">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search for gold Jewellery"
                            className="flex-1 min-w-0 focus:outline-none text-sm"
                        />
                        <Camera size={20} color='maroon' />
                        <Mic size={20} color='maroon' />
                    </div>


                    {/* Expandable mobile menu */}
                    {menuOpen && (
                        <div className="lg:hidden fixed inset-0 z-[110] bg-white overflow-y-auto">

                            {/* CATEGORY LIST */}
                            {!selectedCategory && (
                                <div className="bg-white">

                                    <div className="flex justify-between items-center p-4 ">

                                        <h2 className="text-lg font-semibold"><UserRound /></h2>

                                        <button onClick={() => setMenuOpen(false)}>
                                            <X size={22} />
                                        </button>
                                    </div>
                                    <div className='p-3 '><img src={ticket} alt="" className='relative' />
                                        <div className='absolute top-19 left-8 flex gap-5'>
                                            <div className='pe-5 border-r border-gray-200'><img src={bags} alt="" /></div>
                                            <div>
                                                <div className='font-bold text-xl'>Flat Rs. 500 off</div>
                                                <div className='text-sm'>on your first order</div>
                                                <div className='font-semibold'>LOGIN | SIGN UP</div>
                                            </div>
                                        </div>
                                    </div>

                                    {categories1.map((item, index) => (
                                        <div
                                            key={index}
                                            onClick={() => setSelectedCategory(item)}
                                            className="flex items-center gap-3 p-4 border-b border-gray-100 cursor-pointer"
                                        >
                                            <img
                                                src={item.img}
                                                alt=""
                                                className="h-8 w-8 object-contain"
                                            />

                                            <span className="text-sm text-gray-800">
                                                {item.title}
                                            </span>

                                            <ChevronRight className="ml-auto" size={18} />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* SELECTED CATEGORY PANEL */}
                            {selectedCategory && (
                                <div className="bg-white min-h-screen">

                                    {/* Header */}
                                    <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-4 py-5 border-b">

                                        <button
                                            onClick={() => setSelectedCategory(null)}
                                        >
                                            <ArrowLeft size={23} />
                                        </button>

                                        <div className="flex items-center gap-2">
                                            <img
                                                src={selectedCategory.img}
                                                alt=""
                                                className="h-6 w-6 object-contain"
                                            />

                                            <h2 className="text-lg font-medium">
                                                {selectedCategory.title}
                                            </h2>
                                        </div>

                                        <button onClick={() => {
                                            setSelectedCategory(null);
                                            setMenuOpen(false);
                                        }}>
                                            <X size={22} />
                                        </button>
                                    </div>

                                    <div className="p-4">

                                        {/* Subcategories */}
                                        <h3 className="text-base mb-3">Category</h3>

                                        <div className="grid grid-cols-3 gap-2">
                                            {selectedCategory.subCategories.map((item, index) => (
                                                <button
                                                    key={index}
                                                    className="min-h-10 px-2 py-2 border border-gray-200 rounded-xl text-xs text-center hover:border-red-900"
                                                    onClick={() => {
                                                        console.log("Selected:", item);
                                                    }}
                                                >
                                                    {item}
                                                </button>
                                            ))}
                                        </div>

                                        {/* Banner */}
                                        {selectedCategory.banner && (
                                            <div className="mt-7">
                                                <img
                                                    src={selectedCategory.banner}
                                                    alt="Category banner"
                                                    className="w-full h-44 object-cover rounded-xl"
                                                />
                                            </div>
                                        )}

                                        {/* Price */}
                                        <div className="mt-7">
                                            <h3 className="text-base mb-3">Price</h3>

                                            <div className="grid grid-cols-3 gap-2">
                                                {selectedCategory.prices.map((item, index) => (
                                                    <button
                                                        key={index}
                                                        className="border border-gray-200 rounded-xl py-3 text-xs hover:border-red-900"
                                                    >
                                                        {item}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Occasion */}
                                        <div className="mt-7">
                                            <h3 className="text-base mb-3">Occasion</h3>

                                            <div className="grid grid-cols-3 gap-2">
                                                {selectedCategory.occasions.map((item, index) => (
                                                    <button
                                                        key={index}
                                                        className="border border-gray-200 rounded-xl py-3 px-2 text-xs hover:border-red-900"
                                                    >
                                                        {item}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Gender */}
                                        <div className="mt-7 pb-8">
                                            <h3 className="text-base mb-3">Gender</h3>

                                            <div className="grid grid-cols-3 gap-2">
                                                {selectedCategory.genders.map((item, index) => (
                                                    <button
                                                        key={index}
                                                        className="border border-gray-200 rounded-xl py-3 px-2 text-xs hover:border-red-900"
                                                    >
                                                        {item}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                </div>

                {/* ================= DESKTOP CATEGORY NAVIGATION ================= */}

                <div
                    className="relative"
                    onMouseLeave={() => setActiveMenu(null)}
                >
                    <nav className="hidden lg:block mt-20">

                        <div className="flex items-center justify-center gap-5 lg:gap-7">

                            {categories.map((item, index) => (
                                <div
                                    key={index}
                                    onMouseEnter={() => setActiveMenu(item.title)}
                                    className={`group relative flex items-center gap-2 cursor-pointer whitespace-nowrap text-md pt-2 pb-2 transition-colors duration-300 ease-in-out
        ${activeMenu === item.title
                                            ? "font-semibold text-red-900"
                                            : "text-gray-700 hover:text-red-900"
                                        }`}
                                >
                                    <img
                                        src={item.img}
                                        alt=""
                                        className="h-5 w-5 object-contain transition-transform duration-300 group-hover:scale-110"
                                    />

                                    <div className="text-lg">{item.title}</div>

                                    {/* Animated underline */}
                                    <span
                                        className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#800d19] transition-transform duration-400 ease-in-out origin-center
                                            ${activeMenu === item.title
                                                ? "scale-x-100"
                                                : "scale-x-0 group-hover:scale-x-100"
                                            }`} />

                                </div>
                            ))}

                        </div>

                    </nav>


                    {/* ALL JEWELLERY MENU */}
                    {activeMenu === "All Jewellery" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex border-t border-gray-200">
                            <div className="flex flex-col gap-5 ps-5 pe-8 py-4 text-xl border-r border-gray-200">

                                {["Category", "Price", "Occasion", "Gender"].map((item) => (
                                    <div
                                        key={item}
                                        onMouseEnter={() => setActiveSubMenu(item)}
                                        className={`flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl cursor-pointer transition-all duration-200
                                            ${activeSubMenu === item
                                                ? "border border-[#E5D4D9] bg-[#F3E8E9] text-red-900 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50 border-transparent "
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}

                            </div>
                            <div className="">

                                {/* CATEGORY CONTENT */}
                                {activeSubMenu === "Category" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={jewllerys} alt="" className='h-7 w-7 rounded-full' /></div>All Jewellery</div>
                                                    <div className='group flex gap-2 hover:shadow-lg  hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={ring} alt="" className='h-7 w-7 rounded-full' /></div>Finger Rings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={nosepin} alt="" className='h-7 w-7 rounded-full' /></div>Nose Pin</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={bangle} alt="" className='h-7 w-7 rounded-full' /></div>Bangles</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={earing} alt="" className='h-7 w-7 rounded-full' /></div>Earings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={mangalsutra} alt="" className='h-7 w-7 rounded-full' /></div>Mangalsutra</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={necklace} alt="" className='h-7 w-7 rounded-full' /></div>Necklace </div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={bracelate} alt="" className='h-7 w-7 rounded-full' /></div>Braceltes</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={pendent} alt="" className='h-7 w-7 rounded-full' /></div>Pendants</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={chain} alt="" className='h-7 w-7 rounded-full' /></div>Chains</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={necklaceset} alt="" className='h-7 w-7 rounded-full' /></div>Necklace Set</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer '><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={set} alt="" className='h-7 w-7 rounded-full' /></div><span className='w-22'>Pendants & Earring Set </span></div>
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
                                )}

                                {/* PRICE CONTENT */}
                                {activeSubMenu === "Price" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={price1} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'><ChevronLeft />25K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={price2} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>25K-50K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={price3} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>50K-1L</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={price4} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>1L & Above </span></div>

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
                                )}

                                {/* OCCASION CONTENT */}
                                {activeSubMenu === "Occasion" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={officeware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Office Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={casualware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Casual Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={mordernware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Morden Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={traditionalware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Traditional Ware</span></div>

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
                                )}

                                {/* GENDER CONTENT */}
                                {activeSubMenu === "Gender" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex gap-6 m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={women} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'><ChevronLeft />Women</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={men} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Men</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={kids} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Kids & Teens</span></div>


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
                                )}

                            </div>
                            <div className='border-y  border-x border-x-gray-200  border-y-gray-200'>
                                <div className='h-full w-full p-5 flex flex-col gap-3 '>
                                    <img src={goldimg} alt="" className='rounded-2xl ' />
                                    <span className='text-2xl'>Discover Timeless crafted Gold Jewellery</span>
                                    <div className='text-red-900 w-50 '>
                                        <a href="" className='flex  gap-2 relative underline'><span >Explore More </span> <MoveUpRight size={16} className='absolute bottom-1 left-24' /></a></div></div>
                            </div>
                        </div>
                    )}


                    {/* GOLD MENU */}
                    {activeMenu === "Gold" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex border-t border-gray-200">
                            <div className="flex flex-col gap-5 ps-5 pe-8 py-4 text-xl border-r border-gray-200">

                                {["Category", "Price", "Occasion", "Gold Coin", "Men", "Metal"].map((item) => (
                                    <div
                                        key={item}
                                        onMouseEnter={() => setActiveSubMenu(item)}
                                        className={`flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl cursor-pointer transition-all duration-200
                                            ${activeSubMenu === item
                                                ? "border border-[#E5D4D9] bg-[#F3E8E9] text-red-900 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50 border-transparent "
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}

                            </div>
                            <div className="">

                                {/* CATEGORY CONTENT */}
                                {activeSubMenu === "Category" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>All Gold</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Earings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold rings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/4.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Nose Pin</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/5.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Bangles</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/6.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Chains</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/7.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Engagement Rings </div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/8.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Kadas</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/9.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Bracletes</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/10.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Pendents</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/11.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold Necklace</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer '><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/category/12.webp"]} alt="" className='h-7 w-7 rounded-full' /></div><span className='w-22'>Gold Mangalsutras </span></div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                                {/* PRICE CONTENT */}
                                {activeSubMenu === "Price" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/gold/price/1.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'><ChevronLeft />25K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/gold/price/2.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>25K-50K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/gold/price/3.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>50K-1L</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/gold/price/4.jpg"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>1L & Above </span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* OCCASION CONTENT */}
                                {activeSubMenu === "Occasion" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={officeware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Office Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={casualware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Casual Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={mordernware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Morden Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={traditionalware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Traditional Ware</span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Gold Coin */}
                                {activeSubMenu === "Gold Coin" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>1 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>5 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>25 Gram</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/4.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>2 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/5.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>8 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/6.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>50 Gram </div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/7.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>4 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/coin/8.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>10 Gram</div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                                {/* Men */}
                                {activeSubMenu === "Men" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/men/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>1 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/men/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>5 Gram</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/men/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>2 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/men/4.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>8 Gram</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/men/5.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>4 Gram</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/men/6.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>10 Gram</div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                                {/* Metal */}
                                {activeSubMenu === "Metal" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/metal/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Rose</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/metal/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>White</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gold/metal/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Yellow</div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                            </div>
                            <div className='border-y  border-x border-x-gray-200  border-y-gray-200'>
                                <div className='h-full w-full p-5 flex flex-col gap-3 '>
                                    <img src={rivaahgold} alt="" className='rounded-2xl ' />
                                    <span className='text-2xl'>Jewellery for every story your wedding holds</span>
                                    <div className='text-red-900 w-50 '>
                                        <a href="" className='flex  gap-2 relative underline'><span >Explore More </span> <MoveUpRight size={16} className='absolute bottom-1 left-24' /></a></div></div>
                            </div>
                        </div>
                    )}


                    {/* DIAMOND MENU */}
                    {activeMenu === "Diamond" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex border-t border-gray-200">
                            <div className="flex flex-col gap-5 ps-5 pe-8 py-4 text-xl border-r border-gray-200">

                                {["Category", "Price", "Occasion", "Gender"].map((item) => (
                                    <div
                                        key={item}
                                        onMouseEnter={() => setActiveSubMenu(item)}
                                        className={`flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl cursor-pointer transition-all duration-200
                                            ${activeSubMenu === item
                                                ? "border border-[#E5D4D9] bg-[#F3E8E9] text-red-900 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50 border-transparent "
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}

                            </div>
                            <div className="">

                                {/* CATEGORY CONTENT */}
                                {activeSubMenu === "Category" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>All Diamond</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Earings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Necklace Set</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/4.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Pendent</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/5.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Bangles</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/6.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Rings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/7.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Necklace </div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/8.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Bracletes</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/9.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Mangalsutra</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/diamond/category/10.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond Nose Pins</div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={diamondbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                                {/* PRICE CONTENT */}
                                {activeSubMenu === "Price" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/1.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'><ChevronLeft />25K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/2.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>25K-50K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/3.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>50K-1L</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/4.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>1L & Above </span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={diamondbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* OCCASION CONTENT */}
                                {activeSubMenu === "Occasion" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={officeware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Office Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={casualware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Casual Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={mordernware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Morden Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={traditionalware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Traditional Ware</span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {activeSubMenu === "Gender" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex gap-6 m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={women} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Women</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={men} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Men</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={kids} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Kids & Teens</span></div>


                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={diamondbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}


                            </div>
                            <div className='border-y  border-x border-x-gray-200  border-y-gray-200'>
                                <div className='h-full w-full p-5 flex flex-col gap-3 '>
                                    <img src={dxcdesktop} alt="" className='rounded-2xl ' />
                                    <span className='text-2xl'>Jewellery for every story your wedding holds</span>
                                    <div className='text-red-900 w-50 '>
                                        <a href="" className='flex  gap-2 relative underline'><span >Explore More </span> <MoveUpRight size={16} className='absolute bottom-1 left-24' /></a></div></div>
                            </div>
                        </div>
                    )}

                    {/* Earrings MENU */}
                    {activeMenu === "Earrings" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex border-t border-gray-200">
                            <div className="flex flex-col gap-5 ps-5 pe-8 py-4 text-xl border-r border-gray-200">

                                {["Category", "Price", "Occasion", "Gender", "Metal & Stone"].map((item) => (
                                    <div
                                        key={item}
                                        onMouseEnter={() => setActiveSubMenu(item)}
                                        className={`flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl cursor-pointer transition-all duration-200
                                            ${activeSubMenu === item
                                                ? "border border-[#E5D4D9] bg-[#F3E8E9] text-red-900 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50 border-transparent "
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}

                            </div>
                            <div className="">

                                {/* CATEGORY CONTENT */}
                                {activeSubMenu === "Category" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/category/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>All Earrings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/category/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Jhumkas</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/category/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Drop & Danglers</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/category/4.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Studs & Tops</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/category/5.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Hoop & Huggies</div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={earringsbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                                {/* PRICE CONTENT */}
                                {activeSubMenu === "Price" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/earrings/price/1.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'><ChevronLeft />25K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/earrings/price/2.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>25K-50K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/earrings/price/3.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>50K-1L</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/earrings/price/4.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>1L & Above </span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={earringsbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* OCCASION CONTENT */}
                                {activeSubMenu === "Occasion" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={officeware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Office Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={casualware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Casual Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={mordernware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Morden Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={traditionalware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Traditional Ware</span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={earringsbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Gender */}
                                {activeSubMenu === "Gender" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex gap-6 m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={women} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Women's Earrings</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={kids} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Kids & Teens</span></div>
                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={earringsbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Metal */}
                                {activeSubMenu === "Metal & Stone" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/metal-stones/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Diamond</div>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/metal-stones/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Rose Gold</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/metal-stones/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gold</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/earrings/metal-stones/4.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Platinium Metal</div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={goldbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                            </div>
                            <div className='border-y  border-x border-x-gray-200  border-y-gray-200'>
                                <div className='h-full w-full p-5 flex flex-col gap-3 '>
                                    <img src={dxcdesktop} alt="" className='rounded-2xl ' />
                                    <span className='text-2xl'>Jewellery for every story your wedding holds</span>
                                    <div className='text-red-900 w-50 '>
                                        <a href="" className='flex  gap-2 relative underline'><span >Explore More </span> <MoveUpRight size={16} className='absolute bottom-1 left-24' /></a></div></div>
                            </div>
                        </div>
                    )}

                    {/* Daily Wear MENU */}
                    {activeMenu === "Daily Wear" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex border-t border-gray-200">
                            <div className="flex flex-col gap-5 ps-5 pe-8 py-4 text-xl border-r border-gray-200">

                                {["Category", "Price", "Occasion", "Gender"].map((item) => (
                                    <div
                                        key={item}
                                        onMouseEnter={() => setActiveSubMenu(item)}
                                        className={`flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl cursor-pointer transition-all duration-200
                                            ${activeSubMenu === item
                                                ? "border border-[#E5D4D9] bg-[#F3E8E9] text-red-900 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50 border-transparent "
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}

                            </div>
                            <div className="">

                                {/* CATEGORY CONTENT */}
                                {activeSubMenu === "Category" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/dailywear/category/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>DailyWear Jewellery </div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/dailywear/category/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>DailyWear Rings</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/dailywear/category/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>DailyWear Chains</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/dailywear/category/4.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>DailyWear Mangalsutra</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/dailywear/category/5.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>DailyWear Earrings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/dailywear/category/6.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>DailyWear Pendents</div>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={dailywearbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>

                                    </div>
                                )}

                                {/* PRICE CONTENT */}
                                {activeSubMenu === "Price" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/1.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'><ChevronLeft />25K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/2.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>25K-50K</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/3.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>50K-1L</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/diamond/price/4.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>1L & Above </span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={dailywearbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* OCCASION CONTENT */}
                                {activeSubMenu === "Occasion" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex justify-between m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={officeware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Office Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={casualware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Casual Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={mordernware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Morden Wear</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={traditionalware} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Traditional Ware</span></div>

                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={dailywearbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {activeSubMenu === "Gender" && (
                                    <div className=' w-200 h-123'>
                                        <div className='flex gap-6 m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={women} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Women</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={men} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Men</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={kids} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Kids & Teens</span></div>


                                        </div>
                                        <div className='p-5 rounded-xl '>
                                            <div className='bg-[#F3E8E9] w-full flex relative'>
                                                <img src={dailywearbottom} alt="" />
                                                <div>
                                                    <div className='text-lg'>Jewellery for Every Moment—See It All Here!</div>
                                                    <div className='text-sm text-gray-600'>14,000+ designs to choose from</div>
                                                </div>
                                                <button className='bg-red-900 text-white px-4 py-2 rounded-full m-4 absolute right-5'>View All</button>
                                            </div>
                                        </div>
                                    </div>
                                )}


                            </div>
                            <div className='border-y  border-x border-x-gray-200  border-y-gray-200'>
                                <div className='h-full w-full p-5 flex flex-col gap-3 '>
                                    <img src={under1} alt="" className='rounded-2xl ' />
                                    <span className='text-2xl'>Jewellery for every story your wedding holds</span>
                                    <div className='text-red-900 w-50 '>
                                        <a href="" className='flex  gap-2 relative underline'><span >Explore More </span> <MoveUpRight size={16} className='absolute bottom-1 left-24' /></a></div></div>
                            </div>
                        </div>
                    )}

                    {/* Gemstone MENU */}
                    {activeMenu === "Gemstone" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex border-t border-gray-200">
                            <div className="flex flex-col gap-5 ps-5 pe-8 py-4 text-xl border-r border-gray-200">

                                {["Category"].map((item) => (
                                    <div
                                        key={item}
                                        onMouseEnter={() => setActiveSubMenu(item)}
                                        className={`flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl cursor-pointer transition-all duration-200
                                            ${activeSubMenu === item
                                                ? "border border-[#E5D4D9] bg-[#F3E8E9] text-red-900 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50 border-transparent "
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}

                            </div>
                            <div className="">

                                {/* CATEGORY CONTENT */}
                                {activeSubMenu === "Category" && (
                                    <div className=' w-200 h-123'>
                                        <div className='grid grid-cols-3'>
                                            <div className=' border-b border-r border-gray-200 flex flex-col items-center justify-center'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className=' group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gemstone/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gemstone </div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gemstone/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gemstone Rings</div>
                                                </div>

                                            </div>
                                            <div className='border-b border-r border-gray-200 flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gemstone/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gemstone Earrings</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gemstone/2.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Emerald Stone</div>
                                                </div>
                                            </div>
                                            <div className='border-b border-gray-200  flex flex-col items-center justify-start'>
                                                <div className='flex flex-col gap-7 py-9'>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gemstone/1.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Gemstone Pendents</div>
                                                    <div className='group flex gap-2 hover:shadow-lg hover:bg-gray-100 h-15 w-50 justify-start px-6 items-center rounded-xl  cursor-pointer'><div className='h-10 w-10 rounded-full border border-transparent group-hover:border-red-900 bg-gray-100 flex items-center justify-center'><img src={images["../assets/gemstone/3.webp"]} alt="" className='h-7 w-7 rounded-full' /></div>Ruby </div>
                                                </div>
                                            </div>

                                        </div>

                                    </div>
                                )}
                            </div>
                            <div className='border-y  border-x border-x-gray-200  border-y-gray-200'>
                                <div className='h-full w-full p-5 flex flex-col gap-3 '>
                                    <img src={gemstonedesktop} alt="" className='rounded-2xl ' />
                                    <span className='text-2xl'>Jewellery for every story your wedding holds</span>
                                    <div className='text-red-900 w-50 '>
                                        <a href="" className='flex  gap-2 relative underline'><span >Explore More </span> <MoveUpRight size={16} className='absolute bottom-1 left-24' /></a></div></div>
                            </div>


                        </div>
                    )}

                    {/* Daily Wear MENU */}
                    {activeMenu === "Wedding" && (
                        <div className="absolute top-full left-0 z-90 w-full bg-white shadow-xl flex border-t border-gray-200">
                            <div className="flex flex-col gap-5 ps-5 pe-8 py-4 text-xl border-r border-gray-200">

                                {["Category", "Community", "Metal", "Rivaah Kannada"].map((item) => (
                                    <div
                                        key={item}
                                        onMouseEnter={() => setActiveSubMenu(item)}
                                        className={`flex gap-2 h-10 w-50 justify-start px-6 items-center rounded-xl cursor-pointer transition-all duration-200
                                            ${activeSubMenu === item
                                                ? "border border-[#E5D4D9] bg-[#F3E8E9] text-red-900 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50 border-transparent "
                                            }`}
                                    >
                                        {item}
                                    </div>
                                ))}

                            </div>
                            <div className="">

                                {/* category CONTENT */}
                                {activeSubMenu === "Category" && (
                                    <div className=' w-260 h-123'>
                                        <div className='flex flex-wrap gap-3 m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/category/1.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>All Rivaah</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/category/2.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Wedding Choker</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/category/3.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Wedding Haram</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/category/4.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Wedding Bangles </span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/category/5.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Wedding Diamonds</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/category/6.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Wedding Mangalsutra</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/category/7.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Accessories </span></div>

                                        </div>
                                    </div>
                                )}

                                {/* Community CONTENT */}
                                {activeSubMenu === "Community" && (
                                    <div className=' w-260 h-123'>
                                        <div className='flex flex-wrap gap-3 m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/1.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Bengali Bride</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/2.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Bihar Bride</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/3.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Gujarti Bride</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/4.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Kannada Bride </span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/5.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Marathi Bride</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/6.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Marwari Bride</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/7.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Metrio Bride </span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/6.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Tamil Bride</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/community/7.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Telugu Bride </span></div>

                                        </div>
                                    </div>
                                )}

                                {/* Metal CONTENT */}
                                {activeSubMenu === "Metal" && (
                                    <div className=' w-260 h-123'>
                                        <div className='flex flex-wrap gap-2 m-10'>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/metal/1.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Plain Gold</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/metal/2.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg w-30'>Plain Jewellery with Gold</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/metal/3.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Glass Kundan</span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/metal/4.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg w-40'>Jewellery with Gemstone </span></div>
                                            <div className='flex flex-col gap-2 border border-transparent hover:border-red-900 p-2 rounded-2xl hover:shadow-xl'><img src={images["../assets/wedding/metal/5.webp"]} alt="" className='h-40 w-40 rounded-2xl ' /><span className='flex gap-0 justify-center items-center text-lg'>Plki</span></div>

                                        </div>
                                    </div>
                                )}
                                {/* Metal CONTENT */}
                                {activeSubMenu === "Rivaah Kannada" && (
                                    <div className=' w-260 h-123'>

                                    </div>
                                )}


                            </div>

                        </div>
                    )}

                </div>

            </header>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="light"
            />

        </>
    )
}

export default Navbar
