import React from 'react'

function MenuItem({ text, href, onClick }) {
    
  return (
    <li 
        className='px-4 py-4 hover:bg-gray-300 cursor-pointer leading-semi-regular' 
        onClick={() => onClick(href)}
    >
        {text}
    </li>
  )
}

export default MenuItem