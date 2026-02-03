import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { lazy } from 'react'
import Layout from './components/layout/Layout'
import Loading from './components/shared/Loading'
import NotFound from './pages/NotFound'

const Home = lazy(() => import('./pages/Home'))
const Login = lazy(() => import('./pages/auth/Login'))
const Register = lazy(() => import('./pages/auth/Register'))
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard'))
const Orders = lazy(() => import('./pages/dashboard/Orders'))
const Profile = lazy(() => import('./pages/profile/Profile'))

import ProtectedRoute from './routes/ProtectedRoute'

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Suspense>
  )
}
