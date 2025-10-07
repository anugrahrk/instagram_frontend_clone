import React from 'react'
import Leftside from './elements/leftside'
import Centerpage from './elements/centerpage'
import heart from "./assets/heart.png" 
import Logo from "./assets/instagram-logo.png"
import Home from "./assets/home-icon.png" 
import Search from "./assets/search-interface-symbol.png" 
import Explore from "./assets/compass.png" 
import Chat from "./assets/chat.png"  
import add from "./assets/add.png" 
import user from "./assets/user.jpg" 



function App() {
  return (
    <div className='grid md:grid-cols-6'>
      <div className='hidden md:block md:col-span-1 border-r border-gray-200'><Leftside/></div>
      <div className='sticky block top-0 z-50 p-5 bg-white border-b border-gray-200 md:hidden'><div className='flex justify-between'><img className='w-15 h-6' src={Logo} alt="" /><input className='outline-gray-200 bg-gray-200 pl-3 rounded-md' type="text" placeholder='search' /><img className='w-5 h-5' src={heart} alt="" /></div></div>
      <div className='md:col-span-5'><Centerpage/></div>
      <div className='block sticky bottom-0 p-5 bg-white border-t border-gray-200 z-50 md:hidden'><div className='flex justify-between'><img className='w-5 h-5' src={Home} alt="" /><img className='w-5 h-5' src={Search} alt="" /><img className='w-5 h-5' src={Explore} alt="" /><img className='w-5 h-5' src={add} alt="" /><img className='w-5 h-5' src={Chat} alt="" /><img className='w-6 h-6 rounded-full' src={user} alt="" /></div></div>
    </div>
  )
}

export default App