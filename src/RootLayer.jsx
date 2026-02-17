import React from 'react'
import { Outlet } from 'react-router-dom'
import Navber from './Component/Navber'

const RootLayer = () => {
  return (
    <div>
        {/* <Navber /> */}
        <Outlet />
    </div>
  )
}

export default RootLayer