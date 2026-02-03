import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <section className="py-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Welcome to MyApp</h1>
        <p className="max-w-2xl mx-auto text-muted-foreground mb-6">
          A modern React + TypeScript starter with Tailwind CSS and a shadcn-style component architecture.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/register" className="px-4 py-2 rounded-md bg-primary text-white">Get started</Link>
          <Link to="/pricing" className="px-4 py-2 rounded-md border">Pricing</Link>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded">Auth, RBAC, Token refresh</div>
          <div className="p-4 border rounded">React Query + Axios</div>
          <div className="p-4 border rounded">shadcn/ui inspired components</div>
        </div>
      </section>
    </div>
  )
}
