import React from 'react'

function ParallaxBg({ children, imgUrl, minHeight, className }) {
  
    const style = {
        minHeight: minHeight ? minHeight + 'px' : '500px',
        backgroundImage: `url(${imgUrl})`,
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover'
    }
    return (
    <div style={style} className={`${className}`}>{ children }</div>
  )
}

export default ParallaxBg