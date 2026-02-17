import React from 'react'
import { Link } from 'react-router-dom'

const Li = ({className ,liText}) => {
  return (
    <li>
    <Link className={`font-Poppins font-semibold text-2xl ${className}`}>
        {liText}
    </Link>
  </li>
  )
}

export default Li