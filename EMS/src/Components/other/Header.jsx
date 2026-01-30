import React from 'react'

const Header = ({data}) => {
  console.log(data)
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-md'>Hello <br /><span className='text-3xl'>{data.name} 👋</span> </h1>
 
    </div>
  )
}

export default Header
