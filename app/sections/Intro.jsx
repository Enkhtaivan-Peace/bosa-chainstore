import React, { useRef } from 'react'
import ParallaxBg from 'a/components/ui/containers/ParallaxBg'
import Image from 'next/image'
import { animated } from '@react-spring/web'
import useElementPosition from 'a/common/window/useElementPosition'
import Section from 'a/components/ui/containers/section/Section'
function Intro() {
   const introRef = useRef(null)
   useElementPosition(introRef, { globalName: 'intro' })
  return (
    <Section className='text-center' id='section-intro'>
        <h3 className='text-green-lighter py-6'>БАТАЛГААТ ХҮНС, БАЙНГЫН ХЭРЭГЛЭЭ...</h3>
        <ParallaxBg imgUrl={'/img/bg.jpg'} minHeight={240} className="flex justify-center items-center">
            <Image 
                src={'/img/foreground.png'} 
                alt='ийм зураг байна' 
                width={913} 
                height={220}  
            />
            </ParallaxBg>
    </Section> 
  )
}

export default Intro