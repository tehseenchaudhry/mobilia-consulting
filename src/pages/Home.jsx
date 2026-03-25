import React from 'react'
import HomeHero from '../component/home/HomeHero'
import HomeClient from '../component/home/HomeClient'
import HomeResult from '../component/home/HomeResult'
import HomeWhyChoose from '../component/home/HomeWhyChoose'
import HomeFooter from '../component/home/HomeFooter'
import HomeProcess from '../component/home/HomeProcess'
import HomeServices from '../component/home/HomeServices'
import HomeCategories from '../component/home/HomeCategories'
import HomeAskQuestion from '../component/home/HomeAskQuestion'

const Home = () => {
  return (
    <>
       <HomeHero/>
       <HomeClient/>
       <HomeResult/>
       <HomeWhyChoose/>
       <HomeProcess/>
       <HomeServices/>
       <HomeCategories/>
       <HomeAskQuestion/>
       <HomeFooter/>
    </>
  )
}

export default Home