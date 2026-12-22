import React, { useState } from 'react'
import img1 from '../assets/rsoimage_livechat.jpg'
import { X } from 'lucide-react'

const LiveChat = () => {
  const [livechat, setlivechat] = useState(false)
  const [cross ,setcross]=useState(true)
  return (
    <>
     {cross && (
       <div className=' '>
        <div className='z-10 overflow-hidden fixed right-5 lg:bottom-32 bottom-36 rounded-full px-2 py-1 w-41 flex bg-gray-200 text-gray-800 text-sm justify-between items-center px-3 tracking-wide'>
          How can I help you? <X color='black' strokeWidth={3} size={14} className='' onClick={() => {
            setlivechat(true);
            setcross(false);
        }}  /></div>

        <div className='z-10 overflow-hidden fixed right-5 lg:bottom-10 bottom-16'>
          <img src={img1} alt="" className=' lg:h-20 lg:w-20 h-17 w-17 rounded-full ' /></div>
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
    </>
  )
}

export default LiveChat
