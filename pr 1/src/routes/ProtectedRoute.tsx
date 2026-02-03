import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { getAuthState } from '../store/auth'

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const auth = getAuthState()
  const location = useLocation()
  if (!auth?.accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}
