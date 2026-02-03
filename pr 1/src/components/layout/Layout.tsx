import React, { PropsWithChildren } from 'react'
import Header from './Header'
import Footer from './Footer'

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
      <Footer />
    </div>
  )
}
