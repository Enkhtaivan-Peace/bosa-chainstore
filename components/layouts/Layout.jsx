import React from 'react'
import Header from 'a/components/layouts/Header'
import Footer from 'a/components/layouts/Footer'
import { useTheme } from 'next-themes'

function Layout({ children }) {
    const { theme } = useTheme()
    const currentTheme = theme === 'system' ? systemTheme : theme;
  return (
    <>
        <Header />
            <main>
                { children }
            </main>
        <Footer />
    </>
  )
}

export default Layout