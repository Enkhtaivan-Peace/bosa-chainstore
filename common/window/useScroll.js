/**
 * @createdBy Phill Anderson 2022/02/27
 */
import React, {  useEffect } from 'react'
import { debounce } from 'libs/utils/timer'


export function useScrollCallback(callback) {
  
  useEffect(() => {
    const debounced = debounce(()=> callback(), 500)
    window.addEventListener('scroll', debounced)
    return () => window.removeEventListener('scroll', callback)
  },[])

  return {

  }
}

