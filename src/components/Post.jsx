import React, { useState } from 'react'
import user from "../assets/user.jpg" 
import image from "../assets/image.jpg"
import heart from "../assets/heart.png"
import comment from "../assets/chat.png"
import send from "../assets/send.png"
import saved from "../assets/bookmark.png"
import user2 from "../assets/user2.jpg"
import heart_red from "../assets/heart_red.png"
import emoji from "../assets/emoji.png"


function Post() {
  const [liked,Setliked]=useState(false)
  return (
    <div className='border border-gray-200 rounded-lg mt-10 bg-white'>
        <div className='w-full flex justify-between flex-wrap items-center'><span className='flex flex-wrap items-center p-3'><div className='rounded-full bg-gradient-to-b from-pink-800 to-orange-300 p-1'><img src={user} alt="" className='h-10 w-10 rounded-full border-0' /></div> <p className='pl-2 font-semibold'>User1</p></span> <p className='font-semibold text-gray-600 pr-8'>...</p></div>
        <img className='w-170 h-134' src={image} alt="" />
        <div className='flex p-5 justify-between'> <div className='flex gap-2'><img src={liked?heart_red:heart} onClick={()=>Setliked(!liked)} className='w-7 h-7'/><img src={comment} className='w-7 h-7' alt="" /><img src={send} className='w-7 h-7' alt="" /></div> <div><img src={saved} className='w-7 h-7' alt="" /></div></div>
        <div className='flex pl-2 flex-wrap items-center'><img src={user2} alt="" className='relative left-4 w-7 h-7 rounded-full'/><img src={user2} alt="" className='realtive w-7 h-7 rounded-full'/><p className='flex pl-4'>Liked by <span className='pl-1 pr-1 flex font-semibold'>user1</span> and <span className='pl-1 flex font-semibold'>others</span></p></div>
        <div className='flex px-5 py-2'><p ><span className='font-semibold pr-2'>User1</span>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam dictum velit eu nunc congue, quis egestas mauris ullamcorper. Sed efficitur imperdiet nulla, sed imperdiet odio mollis ac<span className='text-gray-400'>... more</span></p></div>
        <div className='text-gray-400 px-5 py-1'>View all 7 comments</div>
        <div className='text-gray-400 px-5 py-1 pb-4 font-extralight text-xs border-b border-gray-200'>3 DAYS AGO</div>
        <div className='flex p-3 w-full gap-2'><img src={emoji} className='w-7 h-7 ' alt="" /><input className=' outline-0 w-full' type="text" placeholder=' Add a comment...' name="" id="" /><button className='outline-0 text-blue-400/70'>Post</button></div>


    </div>
  )
}

export default Post