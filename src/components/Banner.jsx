import React from 'react'
import logo from '../assets/BannerLogo.png'
const Banner = () => {
  return (
    <section className='h-[10vw] w-full bg-black flex items-center justify-center'>
        <h3 className='text-white text-[4vw] font-bold'>Build your carrer
            <img src={logo} alt="" className='inline-block w-[45px] md:w-[8vw] xl:w-[6vw] p-2'/>
        
        The future awaits for you</h3>
    </section>
  )
}

export default Banner
