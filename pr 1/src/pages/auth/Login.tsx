import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { login as apiLogin } from '../../services/authService'
import { setAuthState } from '../../store/auth'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

type FormValues = z.infer<typeof schema>

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as any)?.from?.pathname || '/dashboard'

  const { register, handleSubmit } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    const resp = await apiLogin(data.email, data.password)
    setAuthState({ user: resp.user, accessToken: resp.accessToken })
    navigate(from, { replace: true })
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm">Email</label>
          <input {...register('email')} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input {...register('password')} type="password" className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <button className="px-4 py-2 bg-primary text-white rounded">Sign in</button>
        </div>
      </form>
    </div>
  )
}
