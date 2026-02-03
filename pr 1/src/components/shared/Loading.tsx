import React from 'react'

export default function Loading() {
  return (
    <div className="w-full h-64 flex items-center justify-center">
      <div className="animate-pulse text-center text-sm text-muted-foreground">Loading...</div>
    </div>
  )
}
