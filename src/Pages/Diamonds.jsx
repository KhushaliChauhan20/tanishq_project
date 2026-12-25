import diamondlogo from '../assets/natural-diamond-logo.png'
import { ArrowDown, ArrowUp ,ArrowRight } from 'lucide-react'
import rare from '../assets/natural diamond/Rare.webp'
import unique from '../assets/natural diamond/UNIQUE.webp'
import timeless from '../assets/natural diamond/TIMELESS.webp'
import valueable from '../assets/natural diamond/VALUABLE.webp'
import { useState } from 'react'

const Diamonds = () => {
  
  const truth = [
    {
      title: "rare",
      content: "A single double-decker bus could hold every gem-quality diamond ever found — a rarity shaped over billions of years and honoured at Tanishq.Each diamond carries its own signature.",
      img: rare
    },

    {
      title: "unique ",
      content: "Much like a snowflake, every natural diamond at Tanishq is unique. No two are alike — making each one a meaningful symbol of life’s most cherished moments.Chosen for what cannot be repeated.",
      img: unique
    },
    {
      title: "timeless",
      content: "Born deep within the Earth under pressure as immense as the Eiffel Tower on a single point, natural diamonds carry a legacy Tanishq has honoured for generations. Eternity is not a metaphor — it is a physical truth.",
      img: timeless
    },
    {
      title: "valueable",
      content: "Like stars, diamonds seem endless. Yet their finiteness is what gives them value — a truth Tanishq has revered and carried forward for generations. A treasure today. A legacy tomorrow.",
      img: valueable
    }]
    const [activeIndex, setActiveIndex] = useState(0);
  const activeTruth = truth[activeIndex];
  return (
    <>
      <section>
        <div className='h-150 w-full relative '>
          <video src="https://staticimg.tanishq.co.in/microsite/natural-diamond/assets/videos/diamonds-hero-desktop-v2.mp4" autoPlay loop className='hidden lg:block h-full w-full object-cover'></video>
          <video src="https://staticimg.tanishq.co.in/microsite/natural-diamond/assets/videos/diamonds-hero-mobile-v2.mp4" autoPlay loop className='block lg:hidden'></video>

          <div className='absolute right-10 top-10'><img src={diamondlogo} alt="" className='h-full w-full ' /></div>
          <div className="absolute left-15 bottom-29 ">
            <div className='text-6xl text-white w-[60%] font-thin font-["Fraunces"] font-serif leading-[76px]'>Forged in eons. Refined by <span className="font-bold ">Tanishq.</span></div>
            <div className='font-["Fraunces"] '>
              <div className='text-white text-[20px]'>Some diamonds are found — a Tanishq diamond is chosen.</div>

              <button className='text-white text-[15px] mt-1'><span className='underline font-semibold'>EXPLORE</span> COLLECTION</button>
            </div>
          </div>

        </div>
      </section>

      <section className='mt-18'>
        <div className='text-center  flex justify-center iteams-center'>
          <div className='w-110 text-4xl'>
            <span className='font-thin'>The Four Truths Behind Every</span>
            <span className='font-semibold'> Tanishq Diamond </span>
            <div className='text-[16px] text-gray-800 mt-4'>A legacy that endures.</div>
          </div>
        </div>

        <div className="w-full max-w-[1200px] mx-auto flex gap-10 px-5 py-16">

          {/* LEFT NAVIGATION */}
          <div className="w-[100px] shrink-0 flex flex-col items-center gap-8">

            {/* UP BUTTON */}
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  (prev - 1 + truth.length) % truth.length
                )
              }
              className="border border-gray-300 rounded-full p-4"
            >
              <ArrowUp />
            </button>

            {/* TITLES */}
            {truth.map((data, index) => (
              <button
                key={data.title}
                onClick={() => setActiveIndex(index)}
                className={`uppercase tracking-[2px] text-sm transition-all
                ${activeIndex === index
                    ? "text-black font-semibold"
                    : "text-gray-400 font-light"
                  }`}
              >
                {data.title}
              </button>
            ))}

            {/* DOWN BUTTON */}
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  (prev + 1) % truth.length
                )
              }
              className="border border-gray-300 rounded-full p-4"
            >
              <ArrowDown />
            </button>

          </div>


          {/* RIGHT CONTENT */}
          <div className="flex-1 min-w-0">

            {/* TITLE */}
            <div className="border-b border-gray-400 pb-1">

              <h1 className="text-5xl font-['Fraunces'] uppercase">
                {activeTruth.title}
              </h1>

            </div>


            {/* DESCRIPTION AND IMAGE */}
            <div className="grid grid-cols-2 gap-10 items-start mt-10">

              {/* TEXT */}
              <div>

                <p className="text-gray-500 text-sm leading-5 max-w-[300px] ">
                  {activeTruth.content}
                </p>

                <button className="mt-10 flex items-center gap-2 text-sm uppercase">
                  <span className="border-b border-black font-semibold">
                    Explore
                  </span>

                  Collection

                  <ArrowRight size={22} />
                </button>

              </div>


              {/* IMAGE */}
              <div className="w-100 -top-30">
                <img
                  src={activeTruth.img}
                  alt={activeTruth.title}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

            </div>

          </div>

        </div>
      </section>
    </>
  )
}

export default Diamonds
