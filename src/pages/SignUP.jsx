import React, { useState } from 'react'
import Container from '../layer/Container'
import sign from '/sign1.png'
import logo from '/logo2.png'
import { RiFacebookLine } from 'react-icons/ri'
import { BiLogoGoogle } from 'react-icons/bi'

const SignUP = () => {

let[fullName, setFullName] = useState()
let[fullNameErr, setFullNameErr] = useState()
let[email, setEmail] = useState()
let[emailErr, setEmailErr] = useState()
let[password, setPassword] = useState()
let[passwordErr, setPasswordErr] = useState()

let manageFullName = (element)=>{
    let fName = element.target.value
    setFullName(fName)
    setFullNameErr("")
}

let manageEmail = (element)=>{
    let fEmail = element.target.value
    setEmail(fEmail)
    setEmailErr("")
}

let managePassword = (element)=>{
    let fPassword = element.target.value
    setPassword(fPassword)
    setPasswordErr("")
}


let manageAccount = ()=>{
    if (!fullName){
        setFullNameErr("Full name is required")
    }

    if (!email){
        setEmailErr("Plz required your email")
    }

    if (!password){
        setPasswordErr("Plz required your password")
    }
}



  return (
    <div className='bg-[#FAE3B6] '>
        <Container className="pt-12 pb-[85px]">
        <div className='flex'>
        <div className="left bg-white w-[60%]">
            <div className='px-[248px] '>
                <h3 className='font-bold font-PFrank text-[64px] text-[#000000]'>Get Started</h3>
            </div>
            <div className='pt-6 px-[236px] flex'>
                <p className='font-medium font-PFrank text-[24px] text-[#868686]' >Already have an account?</p>
                <span className='font-PFrank font-medium text-[24px] text-[#F59C15] ml-[6px] '>Log in</span>
            </div>

            <div className='text-center mt-8'>
                <p className="relative after:content-[''] after:absolute after:w-[230px] after:left-[130px] after:bottom-0 after:h-[2px] after:bg-[#C4C4C4] before:content-[''] before:absolute before:w-[230px] before:right-[134px] before:bottom-0 before:h-[2px] before:bg-[#C4C4C4] ">OR</p>
               
            </div>

            <div className='flex gap-6'>
           <button className='py-4 px-[75px] relative ml-[87px] mt-[49px] rounded-[20px] bg-[#F4F4F4] hover:bg-[#f1e8e8]  text-[#000000]'>Sign up with Google
           <BiLogoGoogle className='w-[31px] h-[31px] bg-[#F4F4F4] text-[#d06435] absolute left-3 top-[14px] rounded-full' />
           </button>
           <button className='py-4 px-[55px] relative  mt-[49px] rounded-[20px] bg-[#4946E5] hover:bg-[#3131a2] text-[#FFFFFF] '>Sign up with Facebook
           <RiFacebookLine className='w-[31px] h-[31px] bg-white text-[#4946E5] absolute left-3 top-[14px] rounded-full' />
           </button>
          
            </div>
            
        <div className='w-[633px] mt-14 pl-[87px] relative'>
            <label className='w-full text-[#868686]' htmlFor="">Full name</label>
           <input onChange={manageFullName} value={fullName} className='w-full border py-3 mt-5 rounded-[20px] outline-none px-2' type="text" placeholder='' />
           
          {
           
             <p className='text-red-800 text-xs absolute top-full font-semibold left-[87px]'>
                {fullNameErr}
             </p>
          }

        </div>

        <div className='w-[633px] mt-9 pl-[87px] relative'>
            <label className='w-full text-[#868686]' htmlFor="email">Email Adress</label>
           <input onChange={manageEmail} value={email} className='w-full border py-3 mt-5 rounded-[20px] outline-none px-2' type="text" placeholder='' />
           
          {
           
             <p className='text-red-800 text-xs absolute top-full font-semibold left-[87px]'>
                {emailErr}
             </p>
          }

        </div>

        <div className='w-[633px] mt-9 pl-[87px] relative'>
            <label className='w-full text-[#868686]' htmlFor="Password">Password</label>
           <input onChange={managePassword} value={password} className='w-full border py-3 mt-5 rounded-[20px] outline-none px-2' type="text" placeholder='' />
           
          {
           
             <p className='text-red-800 text-xs absolute top-full font-semibold left-[87px]'>
                {passwordErr}
             </p>
          }

        </div>

      

       

        <div className='flex mt-6 pl-[86px] gap-4'>
            <input className=' border border-[#CFCFCF]' type="checkbox" />
            <p>I agree to all the Terms, and Privacy Policy and Fees</p>
        </div>

        <div className='mt-[85px] px-[172px]'>
           <button onClick={manageAccount} className='py-[14px] px-[114px] text-[#000000] rounded-[20px] bg-[#FAE3B6]'>Create Account</button> 

        </div>



        </div>

        <div className='right relative w-[40%]'>
            <img className='w-full object-cover rounded-e-[20px]' src={sign} alt="" />
            <img className='top-8 right-8 absolute' src={logo} alt="" />
        </div>


        </div>
        </Container>

    </div>
  )
}

export default SignUP