import Image from 'next/image'
import React from 'react'

function Logo() {
  return (
    <Image 
        src={'/logo.png'} 
        alt='logo' 
        width={304} height={100} 
    />
  )
}

export default Logo