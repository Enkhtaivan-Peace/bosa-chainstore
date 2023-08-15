'use client'
import { useEffect } from 'react'
import Intro from './sections/Intro'
import AboutUs from './sections/AboutUs'
import Posts from './sections/Posts'
import SubStores from './sections/SubStores'
import { useGlobalCtx } from 'a/common/global/useGlobalCtx'
import { useScrollCallback } from 'a/common/window/useScroll'
import { scrollInto } from 'a/libs/utils/scroll'
import useWindow, { useScrollY } from 'a/common/window/useWindow'

export default function Home() {
   const { globalItems } = useGlobalCtx()
   console.log('globalItems', globalItems)
   const headerTop = Math.abs(globalItems.header?.clientRect.top)
   const introTop = Math.abs(globalItems.intro?.clientRect.top)
   const postsTop = Math.abs(globalItems.posts?.clientRect.top)
   const subStoresTop = Math.abs(globalItems.subStores?.clientRect.top)
   
  
   useEffect(() => {
   
   },[])
   return (
    <>
      <Intro />
      <AboutUs />
      <section className='bg-market'>
      </section>
      <Posts />
      <SubStores />
    </>
  )
}
