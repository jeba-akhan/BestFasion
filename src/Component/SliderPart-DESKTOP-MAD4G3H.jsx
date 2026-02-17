import React from 'react'
import Container2 from '../layer/Container2'
import Slider from 'react-slick'
import { SliderItem } from '../layer/SliderItem';

const SliderPart = () => {

    var settings = {

      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 2,
      slidesToScroll: 1,

    };
  


  return (
    <div className='bg-[#DEDEDE]'>
        <Container2 className='pt-[119px]  bg-white'>
        <div className='text-center'>
       <h3 className='font-PFrank font-bold text-[64px] text-[#000000]'>What People Say About Us</h3>
       <p className='font-Poppins font-normal text-[20px] text-[#000000] mt-[42px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam.</p>
       </div>
       
       <Slider {...settings}>
       <div  className=' flex'>
    
     <SliderItem className="w-full " />
     <SliderItem className="w-full " />
     <SliderItem className="w-full " />
     
    
      
     </div>
    </Slider>

    

        </Container2>
    </div>
  )
}

export default SliderPart