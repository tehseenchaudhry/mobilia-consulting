import React from 'react'
import AboutHero from '../component/about/AboutHero'
import AboutFoundition from '../component/about/AboutFoundition'
import AboutCards from '../component/about/AboutCards'
import AboutVlueCards from '../component/about/AboutVlueCards'
import AboutFooter from '../component/about/AboutFooter'

const About = () => {
  return (
    <div>
        <AboutHero/>
        <AboutFoundition/>
        <AboutCards/>
        <AboutVlueCards/>
        <AboutFooter/>
    </div>
  )
}

export default About