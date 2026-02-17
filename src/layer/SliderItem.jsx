import React from 'react'
import sman from '/s man.png'

export const SliderItem = ({className}) => {
  return (
    <div className='my-10 ml-7'>
        
       <div className={`w-[515px] bg-[#FEECC8] pt-8 pb-8 ${className}` }>
        
        <div className='ml-16 mr-14 '>
        <h4  className='font-Poppins pt-8 font-bold text-[18px] text-[#000000] ml-16 mr-14  '>Comfortable And Meet All My Expectation !</h4>

       <p className='font-Poppins font-normal text-[18px] text-[#000000] ml-8 max-w-[458px] mt-8 mr-6 '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam bibendum sagittis. Libero tempor, lacus amet, scelerisque neque mauris odio risus nec. </p>
        </div>
       
      <div className='px-[209px]'>
         <img className='mt-4  ' src={sman} alt="" />
       <p className='mt-[6px]'>John Deep</p>
       <span className=''>Customer</span>
       </div>
       

    </div>

    {/* <div className="max-w-[515px] bg-[#FEECC8] pt-8 pb-8 ">
        
        <div className='ml-16 mr-14 '>
        <h4  className='font-Poppins pt-8 font-bold text-[18px] text-[#000000] ml-16 mr-14  '>Comfortable And Meet All My Expectation !</h4>

       <p className='font-Poppins font-normal text-[18px] text-[#000000] ml-8 max-w-[458px] mt-8 mr-6 '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam bibendum sagittis. Libero tempor, lacus amet, scelerisque neque mauris odio risus nec. </p>
        </div>
       
      <div className='px-[209px]'>
         <img className='mt-4  ' src={sman} alt="" />
       <p className='mt-[6px]'>John Deep</p>
       <span className=''>Customer</span>
       </div>
       

    </div> */}

    </div>
  )
}
