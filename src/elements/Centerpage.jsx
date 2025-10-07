import React from 'react'
import Statusbar from '../components/statusbar'
import Post from '../components/Post'
import Rigthside from '../components/Rigthside'

function Centerpage() {
  const posts=[{id:1},{id:2},{id:3},{id:4}]
  return (
    <div className='bg-gray-50 grid-cols-2 flex'>
      <div className='md:col-span-1 m-5 md:pl-20 md:w-3/5'><Statusbar/>
      {posts.map((post)=>(
        <Post key={post.id}/>
      ))}

      </div>
      <div className='hidden md:block md:col-span-1'><Rigthside/></div>
      </div>
  )
}

export default Centerpage