import React from 'react'
import Image from 'next/image'

import Navbar from '../Navbar/Page'
const Hero = () => {
  return (
    <div
  className="h-screen bg-cover bg-center flex flex-col px-16 py-4"
  style={{ backgroundImage: "url('/images/parfume-2.png')" }}
>
  <Navbar />

  <div className="flex-1 flex items-center"> {/* Décalage gauche */}
    <div className="max-w-lg text-white">
      <p className="text-5xl font-bold leading-tight">
        Révélez votre élégance, sentez la différence.
      </p>
      <p className="text-4xl mt-4">Un parfum, une signature.</p>
    </div>
  </div>
</div>


  )
}

export default Hero