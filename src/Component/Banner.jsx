
import React from 'react'
import dot from '/dot.png'
import banner from '/banner.jpg'
import Container from '../layer/Container'
import Navber from '../Component/Navber'

const Banner = () => {
  return (
    <div className='bg-[#DEDEDE] relative' >
     
     <Container className="bg-[#FAE3B6] rounded-[20px]">
      <Navber />
     <div className='  flex pt-[127px] '>
        <div className="left  w-1/2 ml-[88px] mt-[128px] mb-[185px]">
        <h3 className='max-w-[556px] font-Poppins font-semibold text-[64px] text-[#000000]'>Find The Best Fashion Style 
        For You</h3>
        <p className='max-w-[531px] font-Poppins font-normal mt-7 text-[22px] text-[#000000]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>
        <button className='py-6 px-[90px] bg-black text-white mt-[76px] rounded-[10px]'>SHOP NOW</button>
        </div>

        <div className="right w-1/ mr-20 py-[134px]">
            <div className='img w-[535px] h-[643px] relative z-10'>
                <img className='w-full h-full object-cover rounded-bl-[195px]' src={banner} alt="" />
                <img className='left-[-92px] top-[410px] absolute -z-10' src={dot} alt="" />
            </div>
            {/* <div className='img2 mt-[600px] '>
            <img className='w-full h-full' src={dot} alt="" />
            </div> */}
        </div>
     </div>
     </Container>

    </div>
  )
}

export default Banner