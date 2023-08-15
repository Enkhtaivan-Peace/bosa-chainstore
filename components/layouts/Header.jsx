'use client'
import { ThemeSwitcher } from 'a/common/theme/themeSwitcherBtn'
import React, { useRef } from 'react'
import Slider from '../ui/slider/Slider'
import Image from 'next/image'
import HeaderSliderItem from './HeaderSliderItem'
import { animated, useSpring } from '@react-spring/web'
import useElementPosition from 'a/common/window/useElementPosition'
import useStoreRef from 'a/common/window/useStoreRefs'
import { useGlobalCtx } from 'a/common/global/useGlobalCtx'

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

function Header() {
  const headerRef = useRef(null)
  useElementPosition(headerRef, { globalName: 'header' })
  useStoreRef(headerRef, { globalName: 'headerRef' })
  const { globalItems } = useGlobalCtx()
  console.log('globalItems', globalItems)
  const [props, api] = useSpring(() => ({
    from: { 
        opacity: 0,
      },
    to: { 
        opacity: 1  
    },
    delay: 0.2,
  }),[])

  const style = {
    marginTop: globalItems.header?.offsets.offsetHeight + 'px'
  }

  return (
    <animated.header ref={headerRef} className='mt-[100px]' style={{ style, ...props}}>
        {/* <ThemeSwitcher /> */}
        <Slider 
          items={sliderItems} 
          component = { HeaderSliderItem }
        />
    </animated.header>
  )
}

export default Header