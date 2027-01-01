
import React, { useState, useRef, useEffect } from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

import 'swiper/css'
import under50 from '../assets/under-50k.webp'
import stunning from '../assets/stunning-every-ear.webp'
import goldcoins from '../assets/gold-coins.webp'
import newarrivalbg from '../assets/new-arrivals-background.webp'
import { Gem } from 'lucide-react'
import silver from '../assets/silver-idol.webp'
import stationmangalsutra from '../assets/station-mangalsutra.webp'
import quality from '../assets/tanishq-quality.svg'
import ethically from '../assets/tanishq-ethically.svg'
import transparency from '../assets/tanishq-transparency.svg'
import exchange from '../assets/tanishq-exchange-logo.svg'
import purity from '../assets/tanishq-purity-logo.svg'
import trust from '../assets/tanishq-trust-logo.svg'
import lifetime from '../assets/tanishq-lifetime-logo.svg'
import flower from '../assets/flower_design.svg'
import { ChevronRight, Play, Volume2, VolumeX, IndianRupee, Heart } from 'lucide-react'
import gift from '../assets/gifticon.svg'
import bg from '../assets/home-exchange-bg-desktop.svg'
import bgsm from '../assets/home-exchange-bg.svg'

import exchangeLogo from '../assets/home-exchange-icon.svg'
import product from '../assets/products/2.webp'
import product1 from '../assets/products/1.webp'
import similar from '../assets/similar-icon.svg'
import tryit from '../assets/tryit-icon.svg'


// Desktop Images
import banner1 from '../assets/scroll-1.webp'
import banner2 from '../assets/scroll-2.webp'
import banner3 from '../assets/scroll-3.webp'
import banner4 from '../assets/scroll-4.webp'
import banner5 from '../assets/scroll-5.webp'
import banner6 from '../assets/scroll-6.webp'
import banner7 from '../assets/scroll-7.webp'
import banner8 from '../assets/scroll-8.webp'

// Mobile Images
import smbanner1 from '../assets/mobile/scroll-1.webp'
import smbanner2 from '../assets/mobile/scroll-2.webp'
import smbanner3 from '../assets/mobile/scroll-3.webp'
import smbanner4 from '../assets/mobile/scroll-4.webp'
import smbanner5 from '../assets/mobile/scroll-5.webp'
import smbanner6 from '../assets/mobile/scroll-6.webp'
import smbanner7 from '../assets/mobile/scroll-7.webp'
import smbanner8 from '../assets/mobile/scroll-8.webp'

import img1 from '../assets/Categories/earrings.webp'
import img2 from '../assets/Categories/rings.webp'
import img3 from '../assets/Categories/pendants.webp'
import img4 from '../assets/Categories/mangalsutra.webp'
import img5 from '../assets/Categories/bracelets.webp'
import img6 from '../assets/Categories/bangles.webp'
import img7 from '../assets/Categories/chains.webp'
import img8 from '../assets/Categories/view-all.webp'

import trending1 from '../assets/trending/1.webp'
import trending2 from '../assets/trending/2.webp'
import trending3 from '../assets/trending/3.webp'

import women from '../assets/women.webp'
import men from '../assets/men.webp'
import kids from '../assets/kids.webp'

import wedding from '../assets/world_wedding.webp'
import diamond from '../assets/world_diamond.webp'
import gold from '../assets/world_gold.webp'
import dailywear from '../assets/world_dailywear.webp'

import store from '../assets/experience/store-locator.webp'
import appoinment from '../assets/experience/book-an-appointment.webp'
import expert from '../assets/experience/talk-to-expert.webp'
import digigold from '../assets/experience/Digigold.webp'
import blog from '../assets/experience/blogs.webp'
import guide from '../assets/experience/jewellery-care-guide.webp'
import { Link } from "react-router-dom";

const Home = () => {

    const sliderRef = useRef(null);
    const [activeDot, setActiveDot] = useState(0);

    const videos = [
        { video: "https://cdn1.fireworktv.com/medias/2024/12/20/1734679771-iwgzlfdj/watermarked/720/DiamondsareallyouneedtounleashthatmaincharacterenergyWhetheryoustylethemasstatementpiecesorlayerthemtomakeafashionstatement,Tanishq%E2%80%99swiderangeofjewelleryhe.mp4" },

        { video: "https://cdn1.fireworktv.com/medias/2024/12/20/1734677123-wqpjifmg/watermarked/720/FindtheperfectdiamondthatmakesyoudazzlefromAMtoPMExploretheworldofnaturalandrarediamondsatTanishq%E2%80%99sFestivalofDiamonds,withover10,000diamonddesigns%C2%A0Fe1_1.mp4" },

        { video: "https://cdn5.fireworktv.com/medias/2024/12/20/1734678409-fezmqahu/watermarked/720/Yourearringsparkle,elevated.Turnordinarymomentsintoextraordinaryoneswithapairofdazzlingdiamondearrings.ExploretheworldofnaturalandrarediamondsatTanishq%E2%80%99sFestiv_1.mp4" },

        { video: "https://cdn7.fireworktv.com/medias/2024/12/20/1734678389-rbzsypiw/watermarked/720/Frombusinesshourstoblissfulevenings,makeeverymomentshinebrightwithourdiamondcollection.%C2%A0ExploretheworldofnaturaldiamondsatTanishq%E2%80%99sFestivalofDiamonds,withover-.mp4" },

        { video: "https://cdn1.fireworktv.com/medias/2024/12/20/1734678380-ckotgfwb/watermarked/720/MarkYourMomentwithdiamondscraftedforspecialoccasionsandstylethemwithyourfestiveattireforadazzlingtouch,makingeachmomenttrulyunforgettable.Exploretheworldofnat_1.mp4" }

    ]

    const Experience = [
        { img: store, text: "visit our store " },
        { img: appoinment, text: "book an appoinment" },
        { img: expert, text: "talk to an expert" },
        { img: digigold, text: "digigold" },
        { img: blog, text: "Blogs" },
        { img: guide, text: "jewellery guide" }
    ]

    const gender = [
        { img: women, text: "Women Jewellery" },
        { img: men, text: "Men Jewellery" },
        { img: kids, text: "Kids Jewellery" }
    ]

    const trending = [
        { img: trending1, text: "Auspicious Occation" },
        { img: trending2, text: "Gifting Jewellery" },
        { img: trending3, text: "Origami Edit" }
    ]

    const categories = [
        { img: img1, text: "Earrings", link: "/earrings" },
        { img: img2, text: "Finger Rings", link: "/rings", },
        { img: img3, text: "Pendants", link: "/pendants", },
        { img: img4, text: "Mangalsutra", link: "/mangalsutra", },
        { img: img5, text: "Bracelets", link: "/bracelates", },
        { img: img6, text: "Bangles", link: "/bangles", },
        { img: img7, text: "Chains", link: "/chains", },
        { img: img8, text: "View All", link: "/view all", },]

    // Desktop and Mobile Images
    const images = [
        { desktop: banner1, mobile: smbanner1 },
        { desktop: banner2, mobile: smbanner2 },
        { desktop: banner3, mobile: smbanner3 },
        { desktop: banner4, mobile: smbanner4 },
        { desktop: banner5, mobile: smbanner5 },
        { desktop: banner6, mobile: smbanner6 },
        { desktop: banner7, mobile: smbanner7 },
        { desktop: banner8, mobile: smbanner8 }
    ]

    // Active Slide
    const [active, setActive] = useState(0)

    // Swiper Reference
    const [swiperRef, setSwiperRef] = useState(null)

    const experienceRef = useRef(null);
    const [experienceDot, setExperienceDot] = useState(0);

    const scrollExperience = (index) => {
        const slider = experienceRef.current;
        slider?.children[index]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "start"
        });
        setExperienceDot(index);
    };

    const [current, setCurrent] = useState(2);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };
    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
    };
    const positions = [
        { x: -300, scale: 0.60 },
        { x: -165, scale: 0.78 },
        { x: 0, scale: 1 },
        { x: 165, scale: 0.78 },
        { x: 300, scale: 0.60 },
    ];

    // test section
    const [isMuted, setIsMuted] = useState(true);
    const diamondVideoRef = useRef(null);
    const [showDiamondButton, setShowDiamondButton] = useState(false);

    const handleDiamondPlay = () => {
        const video = diamondVideoRef.current;

        if (video.paused) {
            if (playingVideoRef.current) {
                playingVideoRef.current.play();
            }

            video.play();
            playingVideoRef.current = video;
            setPlayingVideo("diamond");

        } else {
            video.pause();
            playingVideoRef.current = null;
            setPlayingVideo(null);
        }
    };

    // single videos
    const exchangeVideoRef = useRef(null);
    const [exchangePlaying, setExchangePlaying] = useState(false);

    const handleExchangePlay = () => {
        const video = exchangeVideoRef.current;

        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    };

    // multiple videos
    const [playingVideo, setPlayingVideo] = useState(null);
    const playingVideoRef = useRef(null);

    const handleVideoClick = (e, index) => {
        const video = e.currentTarget;

        if (video.paused) {
            if (playingVideoRef.current && playingVideoRef.current !== video) {
                playingVideoRef.current.pause();
            }

            video.play();
            playingVideoRef.current = video;
            setPlayingVideo(index);

        } else {
            video.pause();
            playingVideoRef.current = null;
            setPlayingVideo(null);
        }
    };
    useEffect(() => {
        const videos = document.querySelectorAll(".carousel-card video");

        videos.forEach((video, index) => {
            const offset = (index - current + videos.length) % videos.length;

            let position = offset;
            if (position > 2) position -= videos.length;

            if (position === 0) {
                video.play();
                playingVideoRef.current = video;
                setPlayingVideo(index);
            } else {
                video.pause();
                video.currentTime = 0;
            }
        });
    }, [current]);
    const [wishlist, setWishlist] = useState([]);

    const userId = localStorage.getItem("userId");
    const currentProduct = {
        id: 101,
        productId: "pendant-101",
        name: "Iridescent Blossom Diamond Pendant",
        price: 43363,
        image: product,
        category: "Pendant"
    };

    const toggleWishlist = async (item) => {
        if (!userId) {
            alert("Please login first!");
            return;
        }

        const isWishlisted = wishlist.some(
            (p) => p.productId === item.productId
        );

        try {
            const response = await fetch(
                isWishlisted
                    ? `http://localhost:5000/api/wishlist/${userId}/${item.productId}`
                    : `http://localhost:5000/api/wishlist/${userId}`,
                {
                    method: isWishlisted ? "DELETE" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    ...(!isWishlisted && {
                        body: JSON.stringify({
                            product: {
                                productId: item.productId,
                                name: item.name,
                                price: item.price,
                                image: item.image,
                                category: item.category
                            }
                        })
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setWishlist(data.wishlist.products || []);
            }

        } catch (error) {
            console.log("Wishlist error:", error);
        }
    };

    useEffect(() => {
        const fetchWishlist = async () => {
            if (!userId) return;

            try {
                const response = await fetch(
                    `http://localhost:5000/api/wishlist/${userId}`
                );

                const data = await response.json();

                if (response.ok) {
                    setWishlist(data.wishlist.products || []);
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchWishlist();
    }, [userId]);
    return (
        <>
        <div className="w-full max-w-full overflow-x-hidden">
            <section className="w-full overflow-hidden py-5">

                <Swiper
                    modules={[Autoplay]}
                    onSwiper={setSwiperRef}
                    onSlideChange={(swiper) => {
                        setActive(swiper.realIndex);
                    }}
                    slidesPerView="auto"
                    centeredSlides={true}
                    spaceBetween={30}
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}
                    className="w-full"
                >

                    {images.map((image, index) => (
                        <SwiperSlide
                            key={index}
                            className="!w-[88%] lg:!w-[83%] !h-[200px] sm:!h-[380px] md:!h-[450px] lg:!h-[430px] mt-30 lg:mt-0"
                        >

                            <picture className="block w-full h-full">

                                <source
                                    media="(max-width: 425px)"
                                    srcSet={image.mobile}
                                />

                                <img
                                    src={image.desktop}
                                    alt={`Banner ${index + 1}`}
                                    className="w-full h-full object-cover rounded-xl"
                                />

                            </picture>

                        </SwiperSlide>
                    ))}

                </Swiper>

                {/* Diamond Pagination */}
                <div className="flex justify-center items-center gap-4 mt-6">

                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => swiperRef?.slideToLoop(index)}
                            aria-label={`Go to banner ${index + 1}`}
                            className={`w-2 h-2 rotate-45 transition-all duration-300 ${active === index
                                ? 'bg-[#68151c]'
                                : 'bg-gray-300'
                                }`}
                        />
                    ))}

                </div>

            </section>

            <section className='mt-8'>
                <div className='text-[#300708] text-2xl lg:text-[40px] flex justify-center items-center font-["Fraunces"] leading-tight'>Tanishq Collections</div>
                <div className=' font-medium text-gray-600 lg:text-[24px] flex justify-center items-center font-["Fraunces"]'>Explore our newly launched collection</div>
                <div className='grid grid-cols-1 md:grid-cols-2 mx-5 md:mx-22 my-8 gap-2'>
                    <div className='flex justify-end items-end md:justify-center sm:justify-center '>
                        <img src={under50} alt="" className='lg:h-full object-cover rounded-xl' /></div>
                    <div className='flex flex-col gap-2 items-center md:justify-center '>
                        <div><img src={stunning} alt="" className='rounded-xl' /></div>
                        <div><img src={goldcoins} alt="" className='rounded-xl' /></div>
                    </div>

                </div>
            </section>


            <section className='mt-20'>

                <div className='text-[#300708] lg:text-[40px] text-xl flex justify-center items-center font-["Fraunces"] leading-tight'>
                    Test your Diamonds. Know for sure.
                </div>

                <div className='font-medium text-gray-600 lg:text-[24px] flex justify-center items-center font-["Fraunces"]'>
                    From any jeweller. At no cost.
                </div>

                <div className="w-[88%] mx-auto flex justify-center items-center relative mt-9">

                    <video
                        ref={diamondVideoRef}
                        src="https://cdn1.fireworktv.com/medias/2026/12/8/1796725561-xtkfewsv/watermarked/720/Tanishq_Diamond_Expertise_Centre_Sachin_Desktop.mp4"
                        className="w-full h-full object-fill cursor-pointer rounded-2xl"
                        playsInline
                        muted={isMuted}
                        autoPlay
                        onClick={() => {
                            setShowDiamondButton(true);
                            handleDiamondPlay();
                        }}
                        onEnded={() => {
                            setPlayingVideo(null);
                            playingVideoRef.current = null;
                            setShowDiamondButton(true);
                        }}
                    />

                    {showDiamondButton && playingVideo !== "diamond" && (
                        <button
                            onClick={handleDiamondPlay}
                            className="absolute rounded-full p-4 border border-white/40 bg-white/30 backdrop-blur-sm text-white"
                        >
                            <Play size={30} fill="white" />
                        </button>
                    )}
                    <button
                        onClick={() => setIsMuted(!isMuted)}
                        className="absolute top-5 right-5 text-white p-3 z-10">
                        {isMuted ? <VolumeX size={30} /> : <Volume2 size={30} />}
                    </button>

                    <button className='absolute bg-blue-900 bottom-2 text-sm text-white uppercase px-10 py-3 rounded-full'>Explore</button>

                </div>

            </section>
            <section className='mt-10'>
                <div className=' lg:text-[40px] text-xl flex justify-center items-center font-["Fraunces"] leading-tight'>Pick up where you left</div>
                <div className=' font-medium text-gray-500 lg:text-[26px] text-center flex justify-center items-center font-["Fraunces"]'>Our products tend to sell out quickly, so don't delay in completing your purchase.</div>
                <div className='flex justify-center item-center mt-4'>

                    <div className="w-80 group border border-gray-200 px-5 py-4 shadow-lg">
                        <div className='border border-transparent  mt-4'>
                            <div className="relative h-80 w-full p-4  overflow-hidden hover:border-white hover:border-7">

                                {/* First image */}
                                <img
                                    src={product}
                                    alt="Product"
                                    className="absolute inset-0 z-10 h-full w-full object-cover"
                                />


                                {/* Second image */}

                                <img
                                    src={product1}
                                    alt="Product alternate view"
                                    className="absolute inset-0 z-20 h-full w-full object-cover translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0"
                                />
                                <div className='absolute z-30 hidden group-hover:flex h-12 w-45 border  border-gray-200 bottom-0 right-0 flex'>
                                    <div className='w-[50%] h-full border border-gray-200 bg-white flex gap-2'>
                                        <img src={similar} alt="" className='w-5 ms-2' />
                                        <span className='mt-3 text-sm'>Similar</span>

                                    </div>
                                    <div className='w-[50%] h-full border border-gray-200 bg-white float-end flex gap-2' >
                                        <img src={tryit} alt="" className='w-5 ms-2' />
                                        <span className='mt-3 text-sm'>Try it</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => toggleWishlist(currentProduct)}
                                    className="absolute top-3 right-3 z-30 hover:scale-110 transition-transform"
                                >
                                    <Heart
                                        className="h-5 w-5"
                                        fill={
                                            wishlist.some(
                                                (item) => item.productId === currentProduct.productId
                                            )
                                                ? "red"
                                                : "white"
                                        }
                                        stroke={
                                            wishlist.some(
                                                (item) => item.productId === currentProduct.productId
                                            )
                                                ? "red"
                                                : "#C4C4C4"
                                        }
                                        strokeWidth={1.5}
                                    />
                                </button>
                            </div>
                        </div>
                        <div className="mt-2 text-xl truncate">
                            Iridescent Blossom Diamond Pendant
                        </div>

                        <div className="flex items-center text-2xl mt-1">
                            <IndianRupee /> 43363
                        </div>

                    </div>


                </div>
            </section >

            <section className="w-full mt-17">

                <div className='lg:text-[40px] text-xl flex justify-center items-center font-["Fraunces"] leading-tight'>
                    Find Your Perfect Match
                </div>

                <div className='font-medium text-gray-600 lg:text-[24px] text-center flex justify-center items-center font-["Fraunces"]'>
                    Shop by Categories
                </div>

                {/* Horizontal Scroll Container */}
                <div className="w-full mt-10 overflow-x-auto overflow-y-hidden px-4  scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none] lg:overflow-visible lg:px-22 ">

                    {/* Grid */}
                    <div className="grid grid-cols-4 gap-4 lg:w-full lg:gap-3">

                        {categories.map(function (data, index) {
                            return (
                                <Link
                                    to={data.link}
                                    key={index}
                                    className="w-40 sm:w-44 md:w-60 lg:w-auto"
                                >

                                    <div className="h-42 sm:h-60 md:h-72 lg:h-90 w-40 md:w-full lg:w-full rounded-xl overflow-hidden border border-gray-200">

                                        <img
                                            src={data.img}
                                            alt={data.text}
                                            className="h-full w-full object-cover"
                                        />

                                    </div>

                                    <div className="text-center text-sm md:text-base lg:text-xl uppercase py-3">
                                        {data.text}
                                    </div>

                                </Link>
                            );
                        })}

                    </div>

                </div>

            </section>

            {/*Trending */}
            <section className="w-full overflow-hidden mt-13">

                <div className='lg:text-[40px] text-xl flex justify-center items-center font-["Fraunces"] leading-tight'>
                    Trending Now
                </div>

                <div className='font-medium text-gray-700 lg:text-[25px] text-center flex justify-center items-center font-["Fraunces"]'>
                    Jewellery pieces everyone’s eyeing right now
                </div>

                {/* Cards Section */}
                <div className="mt-10 ms-3 lg:ms-0 flex flex-nowrap gap-3 overflow-x-auto overflow-y-hidden px-2 pb-3 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none] lg:overflow-visible lg:justify-center lg:gap-3 lg:px-0">
                    {trending.map(function (data, index) {
                        return (
                            <div
                                key={index}
                                className=" w-[55%] sm:w-[40%] md:w-[35%] lg:w-80 xl:w-85 2xl:w-95 shrink-0 snap-start flex flex-col items-center ">

                                <div className="w-full h-90 rounded-xl overflow-hidden border border-gray-200">
                                    <img
                                        src={data.img}
                                        alt={data.text}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <div className='w-full text-center text-sm lg:text-2xl text-gray-600 capitalize py-3 font-["Fraunces"]'>
                                    {data.text}
                                </div>

                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Tanishq World */}
            <section className='lg:mt-20 mt-10'>
                <div className=' lg:text-[40px] text-xl flex justify-center items-center font-["Fraunces"] leading-tight text-[#300708]'>Tanishq World</div>
                <div className=' font-medium text-gray-700 lg:text-[25px] text-center flex justify-center items-center font-["Fraunces"]'>A companion for every occasion</div>
                <div className='h-fit flex  flex-wrap gap-3 justify-center items-center mt-10 m-5'>
                    <div className="grid grid-cols-2 gap-2 w-full max-w-6xl">
                        <div className=' flex flex-col gap-1 lg:gap-2 '>

                            <div className="relative overflow-hidden rounded-xl">
                                <img src={wedding} alt="" className=" h-50 w-auto sm:w-full md:w-full lg:h-full md:h-full lg:w-full object-cover" />
                                <div className="absolute bottom-0 left-0 w-full h-[25%] bg-gradient-to-t from-[#8b2028]/95 via-[#8b2028]/50 to-transparent">
                                </div>
                                <h2 className="absolute bottom-7 left-0 w-full text-center text-white lg:text-3xl font-semibold font-['Fraunces']">
                                    Wedding
                                </h2>
                            </div>

                            <div className="relative overflow-hidden rounded-xl">
                                <img src={gold} className="h-45 w-full sm:w-full lg:h-full md:h-full md:w-full lg:w-full object-cover" />
                                <div className="absolute bottom-0 left-0 w-full h-[25%] bg-gradient-to-t from-[#8b2028]/95 via-[#8b2028]/50 to-transparent">
                                </div>
                                <h2 className="absolute bottom-7 left-0 w-full text-center text-white lg:text-3xl font-semibold font-['Fraunces']">
                                    Gold
                                </h2>
                            </div>


                        </div>
                        <div className='flex flex-col gap-1 lg:gap-2'>
                            <div className="relative overflow-hidden rounded-xl">
                                <img src={diamond} alt="" className="h-45 w-full sm:w-full lg:h-full md:h-full md:w-full lg:w-full object-cover" />
                                <div className="absolute bottom-0 left-0 w-full h-[25%] bg-gradient-to-t from-[#8b2028]/95 via-[#8b2028]/50 to-transparent">
                                </div>
                                <h2 className="absolute bottom-7 left-0 w-full text-center text-white lg:text-3xl font-semibold font-['Fraunces']">
                                    Diamond
                                </h2>
                            </div>

                            <div className="relative overflow-hidden rounded-xl">
                                <img src={dailywear} alt="" className="h-50  sm:w-full md:w-full lg:h-full md:h-full lg:w-full object-cover" />
                                <div className="absolute bottom-0 left-0 w-full h-[25%] bg-gradient-to-t from-[#8b2028]/95 via-[#8b2028]/50 to-transparent">
                                </div>
                                <h2 className="absolute bottom-7 left-0 w-full text-center text-white lg:text-3xl font-semibold font-['Fraunces']">
                                    Dailywear
                                </h2>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* New Arrival */}

            <section className="mt-20 w-full overflow-hidden">

                {/* Background and heading */}
                <div className="relative min-h-[200px] lg:min-h-[350px] md:min-h-[380px]">

                    <img
                        src={newarrivalbg}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="relative z-10 px-5 pt-8 md:px-10 md:pt-12 lg:px-16">

                        {/* Heading */}
                        <div className="flex flex-wrap items-center gap-2 md:gap-4">

                            <h2 className="text-white text-[26px] sm:text-3xl md:text-[38px] lg:text-[44px]">
                                New Arrivals
                            </h2>

                            <span className="flex items-center gap-2 bg-[#FFFFFF32] 
                    text-white text-xs sm:text-sm md:text-base
                    px-3 md:px-4 py-2 rounded-full">

                                <Gem size={18} />
                                500+ New Items

                            </span>

                        </div>

                        {/* Description */}
                        <p className="text-white text-sm sm:text-base md:text-xl lg:text-2xl
                max-w-[600px] mt-2">

                            New Arrivals Dropping Daily, Monday through Friday.
                            Explore the Latest Launches Now!

                        </p>

                    </div>
                </div>




                {/* Cards Section */}
                <div className="relative -mt-16 md:-mt-40 lg:-mt-30px-4 sm:px-6 md:px-8 lg:px-16 pb-10">

                    {/* Horizontal Slider */}
                    <div
                        ref={sliderRef}
                        onScroll={(e) => {
                            const slider = e.currentTarget;
                            const cardWidth = slider.children[0].offsetWidth + 20;

                            setActiveDot(
                                Math.min(1, Math.round(slider.scrollLeft / cardWidth))
                            );
                        }}
                        className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory scroll-smooth gap-5 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] lg:grid lg:grid-cols-2 lg:overflow-visible"
                    >

                        {/* Silver Idols */}
                        <div className="relative shrink-0 snap-start w-full lg:w-full h-[200px] md:h-[320px] lg:h-[340px] border-[10px] md:border-[14px] border-white rounded-2xl overflow-hidden">

                            <div className="relative w-full h-full overflow-hidden">
                                <img
                                    src={silver}
                                    alt="Silver Idols"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <span className="absolute bottom-4 left-4 text-white text-lg md:text-2xl font-semibold z-10">
                                Silver Idols
                            </span>

                        </div>



                        {/* Station Mangalsutra */}
                        <div className="relative shrink-0 snap-start w-full lg:w-full h-[200px] md:h-[320px] lg:h-[340px] border-[10px] md:border-[14px] border-white rounded-2xl overflow-hidden">
                            <div className="relative w-full h-full overflow-hidden">
                                <img src={stationmangalsutra} alt="Station Mangalsutra"
                                    className="w-full h-full object-cover" />
                            </div>

                            <span className="absolute bottom-4 left-4 text-white text-lg md:text-2xl font-semibold z-10">
                                Station Mangalsutra
                            </span>
                        </div>
                    </div>


                </div>

                {/* Diamond Navigation */}
                <div className="flex justify-center items-center gap-4 lg:hidden">

                    <button
                        onClick={() => {
                            sliderRef.current?.scrollTo({
                                left: 0,
                                behavior: "smooth"
                            });
                            setActiveDot(0);
                        }}
                        className={`w-2 h-2 rotate-45 ${activeDot === 0 ? "bg-red-900" : "bg-gray-300"
                            }`}
                    />

                    <button
                        onClick={() => {
                            sliderRef.current?.scrollTo({
                                left: sliderRef.current.children[1].offsetLeft -
                                    sliderRef.current.offsetLeft,
                                behavior: "smooth"
                            });
                            setActiveDot(1);
                        }}
                        className={`w-2 h-2 rotate-45 ${activeDot === 1 ? "bg-red-900" : "bg-gray-300"
                            }`}
                    />

                </div>

            </section >


            {/* Videos */}
            < section className='mt-10' >
                <div className=' lg:text-[40px] text-xl flex justify-center text-[#300708] items-center font-["Fraunces"] leading-tight'>Styling 101 With Diamonds</div>
                <div className=' font-medium text-gray-700 lg:text-[25px] text-center flex justify-center items-center font-["Fraunces"]'>Trendsetting diamond jewellery suited for every occasion</div>

                <div className="w-full pt-6 sm:pt-10">

                    <div className="carousel-container relative mx-auto flex h-[370px] sm:h-[400px] lg:h-[450px] w-full max-w-[1000px] items-center justify-center overflow-hidden">
                        <div className="relative w-full h-full">
                            {videos.map((data, index) => {
                                let offset = (index - current + videos.length) % videos.length;

                                if (offset > 2) offset -= videos.length;

                                const position = positions[offset + 2];

                                return (
                                    <div
                                        key={index}
                                        className={`carousel-card absolute left-1/2 top-1/2 h-[340px] w-[calc(100%-24px)] max-w-[300px] sm:h-[350px] sm:w-[250px] lg:h-[420px] lg:w-[310px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl transition-all duration-700 ease-in-out ${offset === 0 ? "active" : ""}`}
                                        style={{
                                            transform: `translate(-50%, -50%) translateX(${position.x}px) scale(${position.scale})`,
                                            zIndex: 10 - Math.abs(offset),
                                            opacity: offset === 0 ? 1 : 0.7,
                                        }}
                                    >
                                        <video
                                            src={data.video}
                                            className="h-full w-full object-cover cursor-pointer"
                                            playsInline
                                            muted
                                            onClick={(e) => handleVideoClick(e, index)}
                                            onEnded={() => {
                                                setPlayingVideo(null);
                                                playingVideoRef.current = null;
                                            }}
                                        />

                                        {playingVideo !== index && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    const video = e.currentTarget.previousElementSibling;
                                                    handleVideoClick({ currentTarget: video }, index);
                                                }}
                                                className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/40 backdrop-blur-sm"
                                            >
                                                <Play size={28} fill="white" color="white" />
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Left Arrow */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-2 sm:left-3 z-20 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black text-xl text-white"
                        >
                            ‹
                        </button>

                        {/* Right Arrow */}
                        <button
                            onClick={nextSlide}
                            className="absolute right-2 sm:right-3 z-20
        flex h-9 w-9 sm:h-11 sm:w-11 items-center
        justify-center rounded-full bg-black text-xl text-white"
                        >
                            ›
                        </button>

                    </div>
                </div>

            </section >

            {/*  Tanishq Assurance */}

            < section className="w-full" >
                <div className="flex flex-col lg:flex-row mt-5">

                    {/* Left Section - Heading */}
                    <div className=" w-full lg:w-1/2 h-[80px] lg:h-[400px] border-t border-gray-300 lg:border-e flex flex-col justify-center items-center px-4 py-10 md:py-20">
                        <div className="flex flex-col items-center text-center">

                            <span className="text-4xl  sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-['Fraunces']">
                                Tanishq
                                <span className="text-red-900">&nbsp;Assurance</span>
                            </span>

                            <span className=" text-gray-500 text-base sm:text-xl md:text-2xl lg:text-[28px] mt-3 text-center ">
                                Crafted by experts, cherished by you
                            </span>

                        </div>
                    </div>


                    {/* Right Section - Assurance Features */}
                    <div className="w-full lg:w-1/2 h-[130px] lg:h-[400px] lg:border-t border-gray-300 flex flex-row justify-center items-center gap-5 sm:gap-10 md:gap-14 lg:gap-12 px-3 sm:px-6 py-8 lg:py-0 ">

                        {/* Quality Craftsmanship */}
                        <div className="flex flex-col items-center justify-center gap-3 flex-1">
                            <img
                                src={quality}
                                alt="Quality Craftsmanship"
                                className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain"
                            />

                            <div className="text-[#300708] text-xs sm:text-base md:text-lg lg:text-[22px] text-center max-w-[110px] sm:max-w-[140px] lg:w-31 leading-tight">
                                Quality Craftsmanship
                            </div>
                        </div>


                        {/* Ethically Sourced */}
                        <div className="flex flex-col items-center justify-center gap-3 flex-1">
                            <img
                                src={ethically}
                                alt="Ethically Sourced"
                                className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain"
                            />

                            <div className=" text-[#300708] text-xs sm:text-base md:text-lg lg:text-[22px] text-center max-w-[110px] sm:max-w-[140px] lg:w-31 leading-tight ">
                                Ethically Sourced
                            </div>
                        </div>


                        {/* Transparency */}
                        <div className="flex flex-col items-center justify-center gap-3 flex-1">
                            <img
                                src={transparency}
                                alt="100% Transparency"
                                className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain"
                            />

                            <div className=" text-[#300708] text-xs sm:text-base md:text-lg lg:text-[22px] text-center max-w-[110px] sm:max-w-[140px] lg:w-31 leading-tight ">
                                100% Transparency
                            </div>
                        </div>

                    </div>

                </div>
            </section >


            {/* Trust program */}
            < section className='mt-9' >
                <div className=' lg:text-[40px] text-xl flex justify-center text-[#300708] items-center font-["Fraunces"] leading-tight'>
                    Program</div>
                <div className=' font-medium text-gray-400 lg:text-[25px] text-[13px] text-center flex justify-center items-center font-["Fraunces"]'>Trusted by 2.8M+ families</div>

                <div className='relative w-full lg:h-auto h-[300px] flex flex-wrap justify-center lg:mt-20 mt-8'>

                    <video
                        ref={exchangeVideoRef}
                        src="https://staticimg.tanishq.co.in/videos/ge-dt.mp4"
                        className='w-full h-full object-cover'
                        playsInline
                        onPlay={() => setExchangePlaying(true)}
                        onPause={() => setExchangePlaying(false)}
                        onEnded={() => setExchangePlaying(false)}
                    />

                    {!exchangePlaying && (
                        <button
                            onClick={handleExchangePlay}
                            className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full p-4 lg:p-8 border border-[#FFFFFF40] bg-[#FFFFFF40] backdrop-blur-sm text-white'
                        >
                            <Play size={30} fill="white" />
                        </button>
                    )}

                    <button className='absolute -bottom-2 lg:bottom-10 bg-white rounded-full px-6 py-3 lg:px-7 lg:py-3 border border-red-900 flex justify-center items-center gap-4 text-xs lg:text-2xl'>
                        Explore Now <ChevronRight />
                    </button>

                    <button className='absolute -bottom-2 lg:bottom-10 bg-white rounded-full px-6 py-3 lg:px-7 lg:py-3 border-1 border-red-900 flex justify-center items-center gap-4 text-xs lg:text-2xl'>Explore Now <ChevronRight /> </button>
                </div>

                <div className='flex lg:flex-row flex-col items-center justify-center lg:gap-1 gap-5 mt-4'>

                    <div className='flex justify-center items-center gap-4'>
                        <hr className='text-gray-200 w-20' />
                        <img src={flower} alt="" className='w-5 lg:w-8' />
                        <hr className='text-gray-200 w-20 block lg:hidden' />
                    </div>

                    <span className=' text-center lg:w-200 w-75 text-gray-600 font-["IBM_Plex_Sans"] italic lg:text-2xl text-md leading-[20px] lg:leading-[30px]'>Trust us to be part of your precious moments and to deliver  jewellery that you'll cherish forever. </span>

                    <div className='flex justify-center items-center gap-4'>
                        <hr className='text-gray-200 w-20  block lg:hidden' />
                        <img src={flower} alt="" className='w-5 lg:w-8' />
                        <hr className='text-gray-200 w-20' />
                    </div>
                </div>

                <div className='flex md:flex-rows flex-wrap justify-center lg:gap-40 gap-12 mt-9'>
                    <div className='text-center flex flex-col items-center w-27  gap-3 lg:gap-2'><img src={exchange} alt="" className='lg:w-26 w-20' /><span className='text-md lg:text-xl leading-[19px]'>Tanishq Exchange</span></div>
                    <div className='text-center flex flex-col items-center w-27 gap-3 lg:gap-4'><img src={purity} alt="" className='lg:w-26 w-20' /> <span className='text-md lg:text-xl leading-[19px]'>The Purity Guarantee</span></div>
                    <div className='text-center flex flex-col items-center w-27 gap-3 lg:gap-0'><img src={trust} alt="" className='lg:w-26 w-17 ' /><span className='text-md lg:text-xl leading-[19px]'>Complete Transparency and Trust</span></div>
                    <div className='text-center flex flex-col items-center w-27 gap-3 lg:gap-0'><img src={lifetime} alt="" className='lg:w-26 w-17' /><span className='text-md lg:text-xl leading-[19px]'>Lifetime Maintenance</span></div>
                </div>

            </section >

            {/* By Gender */}
            < section className="w-full overflow-hidden mt-20" >

                <div className='lg:text-[40px] text-xl flex justify-center items-center font-["Fraunces"] leading-tight'>
                    Curated For You
                </div>

                <div className='font-medium text-gray-700 lg:text-[25px] text-center flex justify-center items-center font-["Fraunces"]'>
                    Shop By Gender
                </div>

                {/* Cards Section */}
                <div className="mt-10 ms-4 flex flex-nowrap gap-3 overflow-x-auto overflow-y-hidden px-4 pb-3 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none] lg:overflow-visible lg:justify-center lg:gap-3 lg:px-0">
                    {gender.map(function (data, index) {
                        return (
                            <div
                                key={index}
                                className=" w-[55%] sm:w-[40%] md:w-[33%] lg:w-95 shrink-0 snap-start flex flex-col items-center ">

                                <div className="w-full h-95 rounded-xl overflow-hidden border border-gray-200">
                                    <img
                                        src={data.img}
                                        alt={data.text}
                                        className="h-full w-full object-cover" />
                                </div>

                                <div className='w-full text-center text-sm lg:text-2xl text-gray-600 capitalize py-3 font-["Fraunces"]'> {data.text} </div>

                            </div>
                        );
                    })}
                </div>
            </section >

            {/* Gift  */}
            < section className='mt-5' >
                <div className='flex flex-wrap justify-center items-center gap-2 w-full '>

                    <div className=' relative lg:h-150 lg:w-140 md:w-150 sm:w-150 h-90 w-full rounded-3xl bg-[#F3E8E9] order-2 lg:order-1'>

                        <div className='h-full w-4 lg:w-10 bg-red-900 ms-8 lg:ms-18'></div>
                        <div className='absolute bottom-8 lg:bottom-18 h-4 lg:h-10 w-full bg-red-900 '></div>
                        <div className='absolute bottom-3 left-3 lg:bottom-8 lg:left-8'><img src={gift} alt="" className='h-15 lg:h-fit' /></div>

                        <div className='absolute top-15 lg:top-27 left-17 lg:left-37'>
                            <div className='lg:text-6xl text-4xl text-red-900'>#GiftOfChoice</div>
                            <div className='mt-2 text-xl w-full lg:text-xl text-gray-600'>Breath taking gifts for your loved one’s</div>
                            <div className='mt-2 lg:mt-1 text-sm lg:text-xl text-red-900 font-semibold'>STARTING AT ₹10,000</div>
                            <div className='mt-8 lg:mt-10'><button className='lg:bottom-10 bg-white rounded-full px-6 py-3 lg:px-7 lg:py-3 border-1 border-red-900 flex justify-center items-center gap-4 text-xs lg:text-2xl'>Explore Now <ChevronRight /></button></div>
                        </div>
                    </div>

                    <div className='relative lg:h-150 lg:w-140 h-90 w-full order-1 lg:order-2'>

                        <div className='h-full w-full'>
                            <img src={bg} alt="" className='absolute inset-0 h-full w-full object-fill hidden sm:hidden lg:block md:hidden' />
                            <img src={bgsm} alt="" className='absolute h-full w-full object-fill block sm:block lg:hidden md:block' />
                        </div>

                        <div className='absolute top-25 left-5 right-5 md:left-1/2 md:right-auto md:-translate-x-1/2 lg:top-22 lg:left-14 lg:translate-x-0 flex flex-col items-center justify-center lg:justify-start lg:items-start'>
                            <img src={exchangeLogo} alt="" className='lg:w-25 w-17 lg:ms-10 md:w-25 ' />
                            <div className='flex justify-center items-center w-full'>
                                <div className='sm:w-100 md:w-100 w-100 text-md lg:text-[27px] lg:w-114 mt-3 lg:mt-5 lg:text-start text-center px-5 leading-[17px] lg:leading-[30px] lg:text-black text-gray-600'>Exchange your old gold at Tanishq, and help reduce India's dependency on imports.</div>
                            </div>
                            <div className='lg:mt-8 lg:mt-10'><button className='lg:ms-0 lg:bottom-10 lg:bg-white rounded-full px-6 py-3 lg:px-7 lg:py-3 lg:border-1 lg:border-yellow-600 flex justify-center items-center gap-4 text-xs lg:text-2xl lg:text-black text-yellow-600'>Know more <ChevronRight /> </button></div>
                        </div>
                    </div>
                </div>
            </section >

            {/* Exprence */}

            <section className="lg:border text-center rounded-2xl mx-4 lg:mx-5 py-9 lg:border-gray-300 overflow-hidden mt-15" >

                <div className='lg:text-[40px] text-xl font-["Fraunces"]'>
                    Tanishq Experience
                </div>

                <div className='text-gray-500 lg:text-[25px] text-[13px] font-["Fraunces"]'>
                    Find a Boutique or Book a Consultation
                </div>

                <div
                    ref={experienceRef}
                    onScroll={(e) => {
                        const slider = e.currentTarget;
                        const cards = [...slider.children];
                        let closest = 0;
                        let distance = Infinity;

                        cards.forEach((card, i) => {
                            const d = Math.abs(card.getBoundingClientRect().left - slider.getBoundingClientRect().left);
                            if (d < distance) {
                                distance = d;
                                closest = i;
                            }
                        });

                        setExperienceDot(closest);
                    }}
                    className="flex flex-nowrap justify-start mt-5 px-0 overflow-x-auto overflow-y-hidden lg:overflow-visible lg:flex-wrap lg:justify-center snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
                >
                    {Experience.map((data, index) => (
                        <div key={index} className="h-[360px] lg:h-[400px] w-[300px] shrink-0 overflow-hidden">

                            <div className="h-[280px] sm:h-[280px] lg:h-[320px] w-full overflow-hidden">
                                <img
                                    src={data.img}
                                    alt={data.text}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="uppercase p-4 text-sm lg:text-lg ">
                                {data.text}
                            </div>

                        </div>
                    ))}
                </div>

                {/* Diamond Buttons */}
                <div className="flex justify-center gap-3 mt-5 lg:hidden">
                    {Experience.map((data, index) => (
                        <button
                            key={index}
                            onClick={() => scrollExperience(index)}
                            className={`w-2 h-2 rotate-45 ${experienceDot === index ? "bg-red-900" : "bg-gray-300"
                                }`}
                        />
                    ))}
                </div>

            </section >

</div>
        </>
    )
}

export default Home
