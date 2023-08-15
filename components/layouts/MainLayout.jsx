'use client'
import React, { useEffect } from 'react'
import Header from 'a/components/layouts/Header'
import Footer from 'a/components/layouts/Footer'
import Nav from './nav/Nav'
import ScrollContainer from '../ui/containers/scroll/ScrollContainer'

function MainLayout({ children }) {
  const scrollIntertia = 70
  return (
    <>
        <Nav />
        <ScrollContainer scrollIntertia={scrollIntertia}>
          <Header />
          <main>
            { children }
          </main>
          <Footer />
        </ScrollContainer>
    </>
  )
}

export default MainLayout