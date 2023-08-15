'use client'
import React, { useRef } from 'react'
import Container from 'a/components/ui/containers/Container'
import Logo from '../Logo'
import { animated, useSpring } from '@react-spring/web'
import NavList from './NavList'
import useElementPosition from 'a/common/window/useElementPosition'
import useStoreRef from 'a/common/window/useStoreRefs'

function Nav() {
    const navRef = useRef(null)
    useElementPosition(navRef, { globalName: 'navigation' })
    useStoreRef( navRef, { globalName: 'navRef' } )
  return (
    <animated.nav className='fixed top-0 left-0 h-[100px] w-full z-50 bg-white' ref={navRef}>
      <Container>
        <div className='flex items-center justify-between'>
          <Logo />
          <NavList />
        </div>
      </Container>
    </animated.nav>
  )
}

export default Nav