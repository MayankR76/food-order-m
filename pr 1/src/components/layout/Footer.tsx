import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t bg-white/60">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} MyApp. All rights reserved.
      </div>
    </footer>
  )
}
