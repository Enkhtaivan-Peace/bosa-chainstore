'use client'
import React from 'react'
import MenuItem from './MenuItem'
import Container from 'a/components/ui/containers/Container'
import Logo from '../Logo'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
function Menu() {
  const { push } = useRouter()
  
  function onClick(href) {
        push(href)
  }
  return (
    <nav className='h-[100px] border-b border-gray-300'>
      <Container>
        <div className='flex items-center justify-between'>
          <Logo />
          <ul 
            className='hidden md:flex flex-wrap text-[13px] font-railwayBold leading-[22px]  tracking-widest uppercase '
          >
              <MenuItem text={'Нүүр хуудас'}  href={'/'} onClick={onClick} />
              <MenuItem text={'Бидний тухай'} href={'/about'} onClick={onClick}/>
              <MenuItem text={'Мэдээлэл'}  href={'/'}onClick={onClick}/>
              <MenuItem text={'Холбоо барих'} href={'/'} onClick={onClick}/>
          </ul>
        </div>
      </Container>
    </nav>
  )
}

export default Menu