import React from 'react'
import Image from 'next/image'
import logo from '../../../../public/images/koki-white-logo.png'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center'>
        <div className="logo">
            <Image src={logo} alt='logo' height={80}/>
        </div>
        <ul className="list flex gap-3">
            <li className='cursor-pointer '>Parfume</li>
            <li className='cursor-pointer '>Brands</li>
            <li className='cursor-pointer '>Review</li>
            <li className='cursor-pointer '>Contact</li>
        </ul>
        
    </nav>
  )
}

export default Navbar