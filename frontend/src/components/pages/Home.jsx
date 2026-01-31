// eslint-disable-next-line no-unused-vars
import React from 'react'
import Hero from "../Home/Hero"
import RecentlyAdded from '../Home/RecentlyAdded'
const Home = () => {
  return (
    <>

    <div className=" px-10 py-8 bg-amber-50">
      <Hero/>
      <RecentlyAdded/>
    </div>
    </>
  )
}

export default Home