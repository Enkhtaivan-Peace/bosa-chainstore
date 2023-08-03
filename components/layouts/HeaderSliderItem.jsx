import Image from 'next/image';
import React from 'react';

function HeaderSliderItem(props) {
  const { src } = props;
  return (
    <div className='w-full max-h-[550px] overflow-hidden'>
        <Image 
            src={'/slider' + src} 
            alt={src} 
            sizes='(min-width: 1600px) 100vw, 550px'
            loading='lazy' 
            width={1600} 
            height={550} 
            className='w-full object-cover'
        />
    </div>
  );
}

export default HeaderSliderItem;