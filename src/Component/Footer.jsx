import React from 'react'
import Container2 from '../layer/Container2'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='bg-[#DEDEDE]'>
        <Container2 className="bg-black pt-24 pb-[108px]">
        <div>
        <ul className='flex gap-[60px] ml-[400px] mt-[54px] '>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#FFFFFF] ">HOT</Link>
                  </li>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#FFFFFF] ">Woman</Link>
                  </li>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#FFFFFF] ">Kids</Link>
                  </li>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#FFFFFF] ">Collection</Link>
                  </li>
                  <li>
                      <Link className="relative font-Poppins font-bold text-[24px] text-[#FFFFFF] ">Trends</Link>
                  </li>
                 
               </ul>
        </div>
        <div>
            <p className="relative font-Poppins font-semibold pt-[111px] text-center text-[24px] text-[#FFFFFF] ">Copyright FRESH. All Right Reserved</p>
        </div>
        </Container2>
    </div>
  )
}

export default Footer