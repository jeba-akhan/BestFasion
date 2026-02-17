import React from 'react'
import { Link } from 'react-router-dom'

const Img = ({src}) => {
  return (
    <Link className='inline-block'>
    <img className='block' src={src} alt={src} />
    </Link>
  )
}

export default Img