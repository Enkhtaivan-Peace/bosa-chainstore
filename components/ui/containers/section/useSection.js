import React from 'react'
import { useSpring, useInView } from '@react-spring/web'

function useSection() {
    const [ref, springs] = useInView(
        () => ({
            from: {
              opacity: 0,
              y: 100,
            },
            to: {
              opacity: 1,
              y: 0,
            },
          }),
          {
            rootMargin: '-40% 0%',
            once: true,
            threshold: 0.5
          }
    )
  return {

  }
}

export default useSection