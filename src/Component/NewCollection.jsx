import React from 'react'
import Container from '../layer/Container'
import new1 from '/new1.png'
import new2 from '/new2.png'
import new3 from '/new3.png'

const NewCollection = () => {
  return (
   <div className='bg-[#DEDEDE] '>
    <Container>
    <div className='bg-white pt-[217px] '>
        <div className='header text-center bg-white'>
            <h2 className='font-bold text-[64px] text-[#000000 ]'>New Collection</h2>
        </div>
        <div className='flex py-10 justify-between px-16'>
            <div className="one relative">
                <img className='w-ful object-contain rounded-[20px]' src={new1} alt="" />
                <button className='py-[10px] px-[122px] bg-white text-black rounded-[20px] absolute left-5 top-[310px] z-10'>Sweater</button>
            </div>
            
            <div className="one relative ">
                <img className='w-full rounded-[20px] ' src={new2} alt="" />
                <button className='py-[10px] px-[140px] bg-white text-black rounded-[20px] absolute left-2 top-[310px] z-10'>Sweater</button>
            </div>
            <div className="one relative ">
                <img className='w-full rounded-[20px] ' src={new3} alt="" />
                <button className='py-[15px] px-[130px] bg-white text-black rounded-[20px] absolute left-5 top-[310px] z-10'>Sweater</button>
            </div>
            
        </div>

    </div>
    </Container>
   </div>
  )
}

export default NewCollection