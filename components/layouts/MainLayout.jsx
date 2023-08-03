import React from 'react'
import Header from 'a/components/layouts/Header'
import Footer from 'a/components/layouts/Footer'
import { useTheme } from 'next-themes'
import Menu from './menu/Menu'
import Image from 'next/image'

function MainLayout({ children }) {
    const { theme } = useTheme()

  return (
    <>  
        <Menu />
        <Header />
          <main>
            { children }
          </main>
        <Footer />
    </>
  )
}

export default MainLayout