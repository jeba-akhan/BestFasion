import React from 'react'
import Container from '../layer/Container'
import dot2 from '/dot2.png'
import f1 from '/f1.png'
import d4 from '/d4.png'


export const BestFashion = () => {
  return (
    <div className='bg-[#DEDEDE] '>

        <Container className="bg-white flex  py-[288px] relative  ">

        <div className='left-[200px] top-[1080px] absolute'>
            <img className='' src={d4} alt="" />
          </div>

         
          <div className='left '>
          <div className='  w-[660px] h-[686px] ml-9 relative z-10 '>
            <img className='w-full h-full rounded-ss-[150px] '  src={f1} alt="" />
            <img className='left-[620px] -z-10 top-[-32px] absolute' src={dot2} alt="" />

            <div className='w-[793px] h-[280px] bg-[#FEECC8] absolute left-[537px] top-[617px] rounded-[20px] -z-20 justify-between flex'>
                   <div className="one py-[73px] ml-[77px]">
                    <div className="text">
                      <p className='font-bold text-[64px] mb-[25px]'>2010</p>
                      <span className='font-Poppins font-medium text-[28px] text-[#000000] '>Founded</span>
                    </div>
                   </div>
                   <div className="one py-[73px] ml-[px]">
                    <div className="text">
                      <p className='font-bold text-[64px] mb-[25px]'>2010</p>
                      <span className='font-Poppins font-medium text-[28px] text-[#000000] '>Founded</span>
                    </div>
                   </div>
                   <div className="one py-[73px] mr-[42px]">
                    <div className="text">
                      <p className='font-bold text-[64px] mb-[25px]'>2010</p>
                      <span className='font-Poppins font-medium text-[28px] text-[#000000] '>Founded</span>
                    </div>
                   </div>

                   
            </div>
           
           </div>
            
        
          </div>
          
          <div className="right ">
                <div className='text ml-[124px] '>
                  <h3 className='max-w-[437px] mt-[74px] font-PFrank font-bold text-[64px] text-[#000000]'>Best Fashion
                  Since 2010</h3>
                  <p className='max-w-[443px] mt-[63px] font-PFrank font-semibold text-[24px] text-[#000000]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>

                </div>
                   
          </div>

        </Container>
       
    </div>
  )
}
