import React from 'react'
import Banner from '../Component/Banner'
import NewCollection from '../Component/NewCollection'
import { BestFashion } from '../Component/BestFashion'
import BestSeller from '../Component/BestSeller'

const Home = () => {
  return (
    <div>
      <Banner />
      <NewCollection />
      <BestFashion />
      <BestSeller />
    </div>
  )
}

export default Home