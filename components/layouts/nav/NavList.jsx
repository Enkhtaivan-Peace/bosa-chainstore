import React, { useCallback } from 'react'
import NavItem from './NavItem'
import { useRouter } from 'next/navigation'
import { animated, useSpringValue, useTrail } from '@react-spring/web'
const navItems = [
  {
    text: 'Нүүр хуудас',
    href: '/'
  },
  {
    text: 'Бидний тухай',
    href: '/'
  },
  {
    text: 'Мэдээлэл',
    href: '/'
  },
  {
    text: 'Холбоо барих',
    href: '/'
  },
] 
function NavList() {
    const { push } = useRouter()
    
    const onClick = useCallback((href) => {
        push(href)
    },[])
    
    const trailSprings = useTrail(navItems.length, {
      from: { transform: "translateY(-100px)" },
      to: { transform: "translateY(0)" },
      config: {
        duration: 200,
        decay: 0.2,
      }
    });
    
  

  return (
    <animated.ul className='hidden md:flex flex-wrap relative text-[13px] font-railwayBold  tracking-widest uppercase'>
      {
        navItems.map((item, idx) => {
         return (
            <NavItem 
                key={'nav-'+idx} 
                {...item}  
                trailSprings={trailSprings[idx]}
                onClick={onClick} 
            />
         )
        })
      }
     
    </animated.ul>
  )
}

export default NavList