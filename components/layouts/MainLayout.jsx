'use client'
import React from 'react'
import Header from 'a/components/layouts/Header'
import Footer from 'a/components/layouts/Footer'
import Nav from './nav/Nav'

function MainLayout({ children }) {

  return (
    <div>
        <Nav />
        <Header />
        <main>
          { children }
        </main>
        <Footer />
    </div>
  )
}

export default MainLayout