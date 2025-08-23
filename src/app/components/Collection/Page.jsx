import React from 'react'
import Card from '../Card/Page'
const collection = () => {
  return (
    <section className='bg-black px-16 py-4'>
        <div className="title text-center text-2xl font-bold">Nos Parfums</div>
        <div className="cards mt-7">
          <Card />
        </div>
    </section>
  )
}

export default collection