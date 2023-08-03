import { ThemeSwitcher } from 'a/common/theme/themeSwitcherBtn'
import React from 'react'
import Slider from '../ui/slider/Slider'
import Image from 'next/image'
import HeaderSliderItem from './HeaderSliderItem'
function Header() {

  const sliderItems = [
    {
      id:1,
      src: '/bg1.jpg'
    },
    {
      id:1,
      src: '/bg2.jpg'
    },
    {
      id:1,
      src: '/bg3.jpg'
    },
  ]
  return (
    <header>
        {/* <ThemeSwitcher /> */}
        <Slider 
          items={sliderItems} 
          component = { HeaderSliderItem }
        />
    </header>
  )
}

export default Header