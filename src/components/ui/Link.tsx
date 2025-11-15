import Link, { type LinkProps as NextLinkProps } from 'next/link'
import { ReactNode } from 'react'
import { classMerger } from '@/utils/classMerger'

type LinkProps = NextLinkProps & {
  className?: string
  children?: ReactNode
}

/**
 * Link component for rendering navigation links with consistent styling.
 * @param props - Props for the Link component.
 * @returns A styled link element.
 * @example
 * <Link href="/about" className="my-custom-class">About Us</Link>
 */
export const CustomLink = ({ className, ...props }: LinkProps) => (
  <Link
    className={classMerger(
      'font-sans text-light hover:text-primary-background transition-colors lg:text-lg',
      className,
    )}
    {...props}
  />
)
