import { useRef, useEffect } from 'react'

interface CheckboxProps {
  checked: boolean
  indeterminate?: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export function Checkbox({ checked, indeterminate, onChange, disabled }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = indeterminate ?? false
    }
  }, [indeterminate])

  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={e => onChange(e.target.checked)}
      className="w-4 h-4 rounded border-neutral-300 text-primary accent-primary cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
    />
  )
}
