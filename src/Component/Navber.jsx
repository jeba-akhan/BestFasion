import React from 'react'
import Container from '../layer/Container'
import logo from '/logo.png'
import { Link } from 'react-router-dom'
import Img from '../layer/Img'
import Li from '../layer/Li'

const Navber = () => {
  return (
    <div className='bg-[#DEDEDE] absolute w-full left-0 top-16 z-[5000]'>
      <Container className="flex items-center justify-between py-14 px-[60px] bg-[#FAE3B6]">
      <div>
       <Img src={logo} />
      </div>
      <ul className='flex gap-[60px]'>
        <Li liText="Men" />
        <Li liText="Woman" />
        <Li liText="Kids" />
        <Li liText="Collection" />
        <Li liText="Trends" />
      </ul>
      <div className=''>
      <button className='py-[10px] px-4 border text-black mr-2 font-Poppins font-semibold text-2xl hover:bg-[#FDBB57] rounded-[10px]'>Login</button>
      
      <Link className='py-[10px] px-4 bg-[#FDBB57] text-black font-Poppins font-semibold text-2xl rounded-[20px] hover:bg-[rgb(184,123,31)]'>Sign up</Link>
      </div>
      
      </Container>

    </div>
  )
}

export default Navber