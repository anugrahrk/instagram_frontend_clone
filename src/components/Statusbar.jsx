import React from 'react'
import user from "../assets/user.jpg" 


function Statusbar() {
  return (
    <div className='flex overflow-y-hidden justify-center w-full pt-5'>
    <div className='h-30 bg-white w-full border border-gray-300 rounded-lg flex justify-center pt-2 pb-2 pl-3 pr-3 flex-wrap items-center gap-6'>
      <div className='text-center text-sm'><div className='rounded-full bg-gradient-to-b h-20 w-20 from-pink-800 to-orange-300 items-center flex justify-center'><img src={user} alt="" className='h-18 w-18 rounded-full  border-4 border-white' /></div>
      <p>user1</p>
      </div>
        <div className='text-center text-sm'><div className='rounded-full bg-gradient-to-b h-20 w-20 from-pink-800 to-orange-300 items-center flex justify-center'><img src={user} alt="" className='h-18 w-18 rounded-full  border-4 border-white' /></div>
      <p>user1</p>
      </div>
      <div className='text-center text-sm'><div className='rounded-full bg-gradient-to-b h-20 w-20 from-pink-800 to-orange-300 items-center flex justify-center'><img src={user} alt="" className='h-18 w-18 rounded-full  border-4 border-white' /></div>
      <p>user1</p>
      </div>
      <div className=' text-center text-sm '><div className='rounded-full bg-gradient-to-b h-20 w-20 from-pink-800 to-orange-300 items-center flex justify-center'><img src={user} alt="" className='h-18 w-18 rounded-full  border-4 border-white' /></div>
      <p>user1</p>
      </div>
      <div className='text-center text-sm '><div className='rounded-full bg-gradient-to-b h-20 w-20 from-pink-800 to-orange-300 items-center flex justify-center'><img src={user} alt="" className='h-18 w-18 rounded-full  border-4 border-white' /></div>
      <p>user1</p>
      </div>
      
        {/* <div className='rounded-full bg-gradient-to-b from-pink-800 to-orange-300'><img src={user} alt="" className='h-18 w-18 rounded-full p-1 border-0' /></div> */}


    </div>
    </div>
  )
}

export default Statusbar