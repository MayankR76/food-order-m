import React from 'react'

type InputProps = React.InputHTMLAttributes<HTMLInputElement>

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return <input ref={ref} className={`w-full border rounded px-3 py-2 ${className || ''}`} {...props} />
})

Input.displayName = 'Input'

export default Input
