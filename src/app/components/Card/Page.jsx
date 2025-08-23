import React from 'react'
import Image from 'next/image'
import img1 from '@images/1.png'
import img2 from '@images/2.png'
import img3 from '@images/3.png'
const Listcards = [
    {id:1, title: "Le Male Elixir", desc: "By Jean Paul Gaultier", price:"999 DHS", img: img1},
    {id:2, title: "Bleu de Chanel Eau de Parfum", desc: "By Chanel ", price:"889 DHS", img: img2},
    {id:3, title: "Sauvage", desc: "By Dior ", price:"699 dhs", img: img3}
]
const card = () => {
  return (
    <div className='cards flex gap-16 justify-center'>
        
            {
                Listcards.map((card) => (
                    <div key={card.id} className="card bg-[#333] p-4 max-w-[350px] rounded-2xl text-white">
                        <Image className='rounded-2xl' src={card.img} alt='image' height={500}/>
                        <p className='text-xl font-semibold mt-4'>{card.title}</p>
                        <p className=' mt-4'>{card.desc}</p>
                        <h2 className='font-semibold mt-4 text-amber-300'>{card.price}</h2>
                    </div>
                ))
            }
       

    </div>
  )
}

export default card