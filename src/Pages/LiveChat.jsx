import React, { useState } from 'react'
import img1 from '../assets/rsoimage_livechat.jpg'
import { X, Ellipsis, Minus, MessageSquare, UserRound } from 'lucide-react'

const LiveChat = () => {
  const [livechat, setlivechat] = useState(false)
  const [cross, setcross] = useState(true)
  const [chatbox, setchatbox] = useState(false)
  return (
    <>
      {cross && (
        <div className=' '>
          <div className='z-20 overflow-hidden fixed right-5 lg:bottom-32 bottom-36 rounded-full px-2 py-1 w-fit flex bg-gray-200 text-gray-800 text-sm justify-between items-center px-3 tracking-wide'>
            How can I help you? <X color='black' strokeWidth={3} size={14} className='' onClick={() => {
              setlivechat(true);
              setcross(false);
            }} /></div>

          <div className='z-20 overflow-hidden fixed right-5 lg:bottom-10 bottom-16 ' >
            <img src={img1} alt="" className=' lg:h-20 lg:w-20 h-17 w-17 rounded-full ' onClick={() => { setchatbox(true) }} /></div>
        </div>
      )}

      {livechat && (
        <div className='' onClick={() => {
          setlivechat(false);
          setcross(true);
        }}>
          <div className='rotate-90 z-10 overflow-hidden fixed lg:bottom-30 bottom-25 -right-7 bg-red-900 text-white h-fit w-fit rounded-b-lg p-2 text-md '>Live Chat</div>
        </div>
      )}

      {chatbox && (
        <div className='lg:h-140 lg:w-85 h-100 w-80 bg-white fixed lg:right-4 lg:top-5 top-45 right-0 absolute z-100 rounded-3xl p-2 shadow-[0_0_15px_rgba(0,0,0,0.25)]  overflow-hidden'>
          <div className='flex justify-between '>
            <div className='h-6 w-6 rounded-full bg-gray-200 flex justify-center items-center'>
              <Ellipsis size={30} fill='black' strokeWidth={1} /></div>

            <div className='h-6 w-6 rounded-full bg-gray-200 flex justify-center items-center' onClick={() => { setchatbox(false) }}>
              <Minus size={15} /></div>
            </div>
          <div className="flex items-center justify-center w-full bg-white/5 backdrop-blur-sm relative ">
            <div className='flex w-45 h-15 bg-white overflow-visible rounded-3xl justify-center items-center gap-8 shadow-[0_0_15px_rgba(0,0,0,0.25)]'>
              <div className='relative flex'>
                <div className='bg-red-900 h-8 w-8 rounded-full text-white flex justify-center items-center z-10 '><MessageSquare size={15} strokeWidth={4} /></div>
                <div className='bg-blue-400 h-8 w-8 rounded-full flex justify-center items-center text-xl font-bold font-["Fraunces"] z-5 absolute left-5'>M</div>
                <div className='absolute h-3 w-3 bg-green-600 rounded-full  left-11 z-30 border-2 border-white'></div>
              </div>
              <div>
                <div className='font-bold text-sm'>MAYA</div>
                <div className='text-sm text-gray-500 tracking-wide'>Product Expert</div>
              </div>
            </div>

          </div>
          <div className='absolute flex gap-3 lg:mt-3 mt-4 lg:ms-3 lg:h-112 lg:w-75 h-100 w-70 overflow-y-auto top-19 justify-center items-center py-28 '>
            <div className='flex '>
              <div className='h-5 w-5 bg-red-900 text-white rounded-full flex items-center justify-center'><UserRound fill='white' size={10} /></div>
              <div className='border border-gray-300 rounded-2xl h-fit w-60 lg:p-5 p-2 '>
                <div className='text-xs lg:text-[15px] w-48'>Welcome to Tanishq! Please fill in the form below before starting the chat.</div>
                <div className='flex flex-col lg:gap-5 gap-2 mt-5'>
                  <div className='flex flex-col gap-1 '>
                    <label htmlFor="" className='text-gray-800'>Name:</label>
                    <input type="text" className='bg-gray-200 border border-gray-500 lg:h-10 h-8 rounded-lg focus:bg-white focus:border-red-900 focus:outline-none p-2' required />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <label htmlFor="" className='text-gray-800'>Mobile:</label>
                    <input type="text" className='bg-gray-200 border border-gray-500 lg:h-10 h-8 rounded-lg focus:bg-white focus:border-red-900 focus:outline-none p-2' required />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <label htmlFor="" className='text-gray-800'>E-mail:</label>
                    <input type="text" className='bg-gray-200 border border-gray-500 lg:h-10 h-8 rounded-lg focus:bg-white focus:border-red-900 focus:outline-none p-2' required />
                  </div>
                  <div className='flex flex-col mt-4  lg:mt-0'>
                    <button className='w-full bg-red-900 lg:h-10 h-8 rounded-xl text-white font-semibold'>Start the Chat</button>
                  </div>

                </div>

              </div>
            </div>
          </div>
          <div className='absolute text-xs z-2 bg-white lg:h-8 h-fit text-gray-600 flex justify-center items-end lg:bottom-2 bottom-0 w-full'>
            Powerd by Text
          </div>
        </div>
      )}
    </>
  )
}

export default LiveChat
