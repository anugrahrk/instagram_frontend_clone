import React from 'react'
import Logo from "../assets/instagram-logo.png"
import Home from "../assets/home-icon.png" 
import Search from "../assets/search-interface-symbol.png" 
import Explore from "../assets/compass.png" 
import Chat from "../assets/chat.png" 
import heart from "../assets/heart.png" 
import add from "../assets/add.png" 
import user from "../assets/user.jpg" 
import more from "../assets/hamburger.png" 



function Leftside() {
  return (
    <div className=' fixed w-57 '>
      <div><img src={Logo} alt="" className='w-30 h-19' /></div>
      <div className='flex flex-wrap items-center'><span className='p-5'><img src={Home} alt="" className='w-6 h-6'/></span><span>Home</span></div>
      <div className='flex flex-wrap items-center'><span className='p-5'><img src={Search} alt="" className='w-6 h-6'/></span><span>Search</span></div>
      <div className='flex flex-wrap items-center'><span className='p-5'><img src={Explore} alt="" className='w-6 h-6'/></span><span>Explore</span></div>
      <div className='flex flex-wrap items-center'><span className='p-5'><img src={Chat} alt="" className='w-6 h-6'/></span><span>Messages</span></div>
      <div className='flex flex-wrap items-center'><span className='p-5'><img src={heart} alt="" className='w-6 h-6'/></span><span>Notifications</span></div>
      <div className='flex flex-wrap items-center'><span className='p-5'><img src={add} alt="" className='w-6 h-6'/></span><span>Create</span></div>
      <div className='flex flex-wrap items-center'><span className='p-5'><img src={user} alt="" className='w-8 h-8 rounded-full'/></span><span>Profile</span></div>
      <div className='flex flex-wrap items-center mt-5'><span className='p-5'><img src={more} alt="" className='w-6 h-6'/></span><span>More</span></div>
    </div>
  )
}

export default Leftside