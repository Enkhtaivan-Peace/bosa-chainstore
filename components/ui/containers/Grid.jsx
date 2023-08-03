import React from 'react'

function Grid({children, width, className}) {
    let theWidth = width ? width + 'px': '250px'
    const style = {
        gridTemplateColumns:`repeat( auto-fit, minmax(${theWidth}, 1fr))`,
    }
  return (
    <div className={`grid ${className ?? ''}`} style={style}>
        { children }
    </div>
  )
}

export default Grid