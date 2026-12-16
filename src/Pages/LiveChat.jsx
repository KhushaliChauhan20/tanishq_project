import React from 'react'
import img1 from '../assets/rsoimage_livechat.jpg'

const LiveChat = () => {
  return (
    <>
        <div className='z-10 overflow-hidden fixed '>
            <div className='border rounded-full px-2 py-1 w-40'>How can I help you? </div>
            <div className='right-0'><img src={img1} alt="" className=' h-20 w-20 rounded-full '/></div>
        </div>
    </>
  )
}

export default LiveChat
