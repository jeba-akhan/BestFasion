import React from 'react'
import Container from '../layer/Container'
import b1 from '/b1.png'
import b2 from '/b2.png'
import { FaStar } from 'react-icons/fa'

const BestSeller = () => {
  return (
    <div className='bg-[#DEDEDE] pb-52'>
        <Container className="bg-[#CFA485]">
           <div className='flex'>
           <div className="one mt-9 mb-[179px] ml-[189px]">
            <h3 className='font-Poppins font-bold text-[#FFFFFF] text-[64px] max-w-[437px] mb-[43px]'>Best Seller Product</h3>
            <p className='font-Poppins font-bold text-[#FFFFFF] text-[24px] max-w-[437px] mb-10'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam bibendum sagittis. Libero tempor, lacus amet, scelerisque neque mauris odio risus nec. Nisl, parturient at morbi morbi sit arcu. At integer maecenas tortor non lectus.</p>
            <button className='py-6 px-[86px] bg-black text-white rounded-[10px]'>Learn MORE</button>
           </div>
            <div className="two pt-[68px] pb-[209px] ml-8">
                <div className='img w-[366px] h-[424px]'>
                    <img className='w-full h-full rounded-t-[60px]' src={b1} alt="" />
                    <div className='text  bg-white'>
                    <div className='ml-[22px] flex gap-2 pt-4'>
                    <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                    </div>
                    <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Sweater Shirt</p>
                      <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$45.99</span> <span className='ml-[22px]'>$35.99</span>
                    </div>

                </div>

                

            </div>

            <div className="two pt-[151px] pb-[127px] mr-16 ml-8">
                <div className='img w-[366px] h-[424px]'>
                    <img className='w-full h-full rounded-t-[60px]' src={b2} alt="" />
                    <div className='text  bg-white'>
                    <div className='ml-[22px] flex gap-2 pt-4'>
                    <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                    </div>
                    <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Pants fashion</p>
                      <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
                    </div>

                </div>

                

            </div>
            
           </div>
        </Container>
    </div>
  )
}

export default BestSeller