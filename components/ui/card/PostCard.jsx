import React from 'react'
import Image from 'next/image'
import {FaCalendarAlt} from 'react-icons/fa'
import Link from 'next/link'
function PostCard(props) {
    const { id, title, img, date, content } = props
  return (
    <article className='flex flex-col gap-4 text-left pb-10'>
        <Image src={img} width={620} height={372} alt={ title + '-ийн зураг' } />
        <h4 className=''>{title}</h4>
        <div className='flex items-center gap-2 text-gray-lightest'>
            <FaCalendarAlt />
            <label>{ date }</label>
        </div>
        <p className='leading-medium-extra'>{ content }</p>
        <div>
            <Link href={ '/posts/' + id } className='special-text'>Дэлгэрэнгүй</Link>
        </div>
    </article>
  )
}

export default PostCard