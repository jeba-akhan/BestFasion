import React from 'react'
import Container2 from '../layer/Container2'
import d1 from '/d1.png'
import d2 from '/d2.png'
import d0 from '/d0.png'
import day1 from '/day1.png'
import dot7 from '/dot7.png'

const TheDay = () => {
  return (
    <div className='bg-[#DEDEDE]'>
        <Container2 className="bg-white pt-[228px] pl-[46px] pr-[60px] ">
            <div className='bg-[#FAE3B6] rounded-[20px] flex gap-[394px]'>
                <div className="left pt-[105px] pl-[75px] pb-10">
                    <h3 className='font-bold font-PFrank text-[64px] text-[#000000]'>Deal Of The Day</h3>

                    <p  className='max-w-[569px] mt-8 font-bold font-PFrank text-[24px] text-[#000000]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam bibendum sagittis.</p>
                    <div className='box flex mt-[69px] gap-7'>
                   <div className="one w-[104px] h-[140px] ">
                     <img className='' src={d1} alt="" />
                   </div>
                   <div className="one w-[104px] h-[140px] ">
                     <img className='' src={d2} alt="" />
                   </div>
                   <div className="one w-[104px] h-[140px] ">
                     <img className='' src={d0} alt="" />
                   </div>



                    </div>
                    <button className='py-6 px-[86px] text-white bg-black rounded-[10px] mt-[70px]'>SHOP NOW</button>
                </div>
                <div className="right pt-[51px] pr-[60px] pb-[98px] ">
                    <div className="image w-[436px] relative z-30">
                     <img src={day1} alt="" />
                     <img className='left-[-71px] top-[501px] absolute -z-30' src={dot7} alt="" />
                    </div>

                </div>

            </div>

        </Container2>

    </div>
  )
}

export default TheDay