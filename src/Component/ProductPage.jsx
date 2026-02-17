import React from 'react'
import { Link } from 'react-router-dom'
import dot5 from '/dot5.png'
import g1 from '/g1.png'
import g2 from '/g2.png'
import g3 from '/g3.png'
import g4 from '/g4.png'
import g5 from '/g5.png'
import g6 from '/g6.png'
import g7 from '/g7.png'
import g8 from '/g8.png'
import Container2 from '../layer/Container2'
import TheDay from '../Component/TheDay'
import SliderPart from '../Component/SliderPart'
import VideoPart from '../Component/VideoPart'
import Footer from '../Component/Footer'
import { FaStar } from 'react-icons/fa'






export const ProductPage = () => {
  return (
    <div className='bg-[#DEDEDE] pb-40'>

  <Container2 className="bg-white ">
  <h2 className='font-DM font-bold text-[50px] text-[#262626] capitalize text-center'>
                  {window.location.pathname.split("/")[1]}  {window.location.pathname.split("/")[2]}
               </h2>
               <ul className='flex gap-[60px] ml-[375px] mt-8 '>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#000000] after:content-['']  after:absolute after:w-0 after:left-0 after:bottom-0 after:h-[3px] after:bg-black hover:after:w-full">HOT</Link>
                  </li>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#000000] after:content-['']  after:absolute after:w-0 after:left-0 after:bottom-0 after:h-[3px] after:bg-black hover:after:w-full">ON SALE</Link>
                  </li>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#000000] after:content-['']  after:absolute after:w-0 after:left-0 after:bottom-0 after:h-[3px] after:bg-black hover:after:w-full">TRENDING NOW</Link>
                  </li>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#000000] after:content-['']  after:absolute after:w-0 after:left-0 after:bottom-0 after:h-[3px] after:bg-black hover:after:w-full">NEW ARRIVAL</Link>
                  </li>
               </ul>
             
               
               <div className="two pt-[153px]  ml-[53px] flex gap-x-[31px]">
      
                      <div className='img w-[366px] h-[424px] relative z-50'>
      
                      <img className='left-[-53px] top-[-53px] -z-50 absolute ' src={dot5} alt="" />
      
                          <img className='w-full h-full rounded-ss-[60px] ' src={g1} alt="" />
                          <div className='text  bg-white'>
                          <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
                          <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Sweater Shirt</p>
                            <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
                          </div>
      
                      </div>
      
                      <div className='img w-[366px] h-[424px] '>
                          
                              <img className='w-full h-full' src={g2} alt="" />
                              <div className='text  bg-white'>
                              <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
                              <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Pastel Long Sleeve</p>
                                <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
                              </div>
          
                          </div>
                          <div className='img w-[366px] h-[424px] '>
                          
                          <img className='w-full h-full' src={g3} alt="" />
                          <div className='text  bg-white'>
                          <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
                          <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>T-Shirt orange</p>
                            <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
                          </div>
      
                      </div>
                      <div className='img w-[366px] h-[424px] '>
                          
                          <img className='w-full h-full' src={g4} alt="" />
                          <div className='text  bg-white'>
                          <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
                          <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Blue Bombers</p>
                            <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
                          </div>
      
                      </div>
      
                  </div>

         <div className="two ml-[53px] pt-[153px]  flex gap-[31px]">
      
      <div className='img w-[366px] h-[424px]   '>
          <img className='w-full h-full ' src={g5} alt="" />
          <div className='text  bg-white'>
          <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
          <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Sweater Shirt</p>
            <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
          </div>

      </div>

      <div className='img w-[366px] h-[424px] '>
          
              <img className='w-full h-full' src={g6} alt="" />
              <div className='text  bg-white'>
              <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
              <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Pastel Long Sleeve</p>
                <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
              </div>

          </div>
          <div className='img w-[366px] h-[424px] '>
          
          <img className='w-full h-full' src={g7} alt="" />
          <div className='text  bg-white'>
          <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
          <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>T-Shirt orange</p>
            <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
          </div>

      </div>
      <div className='img w-[366px] h-[424px] '>
          
          <img className='w-full h-full' src={g8} alt="" />
          <div className='text  bg-white'>
          <div className='ml-[22px] flex gap-2 mt-3 '>
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          <FaStar className='text-[#FFAF37]' />
                          
                          </div>
          <p className='font-Poppins font-semibold text-[22px] mt-3 ml-[22px] text-[#000000]'>Blue Bombers</p>
            <span className='font-normal ml-[22px] text-[#C4C4C4] text-[24px]'>$55</span> <span className='ml-[22px]'>$44.99</span>
          </div>

      </div>

       
       </div>

      
  <TheDay />
  <SliderPart />
  <VideoPart />
  <Footer />

  </Container2>
    </div >
  )
}
