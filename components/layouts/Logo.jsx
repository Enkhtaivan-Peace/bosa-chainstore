'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { animated, useSpring } from '@react-spring/web'

function Logo() {
  const [props, api] = useSpring(() => ({
    from: { 
        x: '-100%' ,
        opacity: 0,
      },
    to: { 
        x: '0' ,
        opacity: 1  
    },
    delay: 200,
}),[])
  return (
    <animated.div style={props}>
      <Link href={'/'}>
        <Image 
            src={'/logo.png'} 
            alt='logo' 
            width={304} height={100} 
        />
      </Link>
    </animated.div>
  )
}

export default Logo