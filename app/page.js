import React from 'react'
import Carousel from './components/Carousel'
import HeroSection from './components/Hero'
import VideoSection from './components/VideoSection'
import TrustedBy from './components/TrustedBy'

export default function page() {
  return (
    <div>
      <HeroSection />
      <Carousel />
      <VideoSection />
      <TrustedBy />
    </div>
  )
}
