import React from 'react'

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded">Overview card</div>
        <div className="p-4 border rounded">Stats</div>
        <div className="p-4 border rounded">Recent activity</div>
      </div>
    </div>
  )
}
