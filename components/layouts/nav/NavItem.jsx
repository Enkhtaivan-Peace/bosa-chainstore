import React from 'react'
import { animated } from '@react-spring/web'
function NavItem({ text, href, onClick, trailSprings }) {
    
  return (
    <animated.li 
        style={ { ...trailSprings } }
        className='px-4 py-4 hover:bg-gray-300 cursor-pointer leading-semi-regular' 
        onClick={() => onClick(href)}
    >
        {text}
    </animated.li>
  )
}

export default NavItem