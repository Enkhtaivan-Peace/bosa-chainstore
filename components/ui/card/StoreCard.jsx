import Image from 'next/image'
import React from 'react'
import Flex from '../containers/Flex'

function StoreCard({ id, name, img, address, phone, desc }) {
  return (
    <article className='overflow-hidden'>
        <Image 
            src={img} 
            width={600} 
            height={382} 
            alt={'bosa store image ' + name } 
            className='rounded-sm'
        />
        <h4 className='mt-[30px] mb-1'>{ name }</h4>
        <Flex className='gap-4 flex-col text-tiny leading-extra-loose pr-7'>
            {
                !address ? <p className='text-tiny leading-extra-loose'>{desc}</p> : 
                <Flex className=' gap-3'>
                    <label>Хаяг:</label>
                    {address}
                </Flex>
            }
            {
                phone &&
                <Flex className='text-tiny items-center gap-3'> 
                    <label>Утас:</label>
                   { phone }
                </Flex>
            }
        </Flex>    
    </article>
  )
}

export default StoreCard