'use client'
import React, { useRef } from 'react'
import ParallaxBg from 'a/components/ui/containers/ParallaxBg'
import Image from 'next/image'
import useElementPosition from 'a/common/window/useElementPosition'
import useStoreRef from 'a/common/window/useStoreRefs'
function Intro() {
   const introRef = useRef(null)
   useElementPosition(introRef, { globalName: 'intro' })
   useStoreRef(introRef, { globalName: 'introRef'})
  return (
    <section ref={introRef} className='text-center' id='section-intro'>
        <h3 className='text-green-lighter py-6'>БАТАЛГААТ ХҮНС, БАЙНГЫН ХЭРЭГЛЭЭ...</h3>
        <ParallaxBg imgUrl={'/img/bg.jpg'} minHeight={240} className="flex justify-center items-center">
            <Image 
                src={'/img/foreground.png'} 
                alt='ийм зураг байна' 
                width={913} 
                height={220}  
            />
            </ParallaxBg>
    </section> 
  )
}

export default Intro