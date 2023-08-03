import Image from 'next/image'
import React from 'react'

function SliderItem({ src }) {
  return (
    <div>
        <Image src={src} />
    </div>
  )
}

export default SliderItem