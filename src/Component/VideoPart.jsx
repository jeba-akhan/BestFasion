import React from 'react'
import v1 from '/v1.png'
import v2 from '/v2.png'
import v3 from '/v3.png'
import v4 from '/v4.png'
import Container2 from '../layer/Container2'

const VideoPart = () => {
  return (
    <div className=' bg-[#DEDEDE] relative'>
        <Container2 className="bg-white">
            <div className='flex'>
            <img src={v1} alt="" />
            <img src={v2} alt="" />
            <img src={v3} alt="" />
            <img src={v4} alt="" />
            </div>
            <div className='bg-[rgba(255,255,255,0.91)] top-[230px] font-bold font-Poppins text-[28px] text-[#000000] left-[400px] absolute py-[43px] px-[88px] rounded-[10px]'>Follow Our INSTAGRAM : @FRESH</div>
        </Container2>
    </div>
  )
}

export default VideoPart