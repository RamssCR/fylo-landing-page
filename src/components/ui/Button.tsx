'use client'
import type { ButtonHTMLAttributes } from 'react'
import { classMerger } from '@/utils/classMerger'

/**
 * Component that renders a styled button element.
 * @param props - Button HTML attributes including optional className and type.
 * @returns A button element with predefined styles and additional props.
 * @example
 * <Button onClick={() => alert('Clicked!')}>Click Me</Button>
 */
export const Button = ({
  className,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    type={type}
    className={classMerger(
      'font-medium bg-linear-to-r from-primary-background to-secondary-background text-light font-mono',
      'rounded-full py-3 px-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'focus-visible:ring-primary-background hover:cursor-pointer hover:brightness-125 transition-colors',
      className,
    )}
    {...props}
  />
)
