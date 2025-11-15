'use client'
import { Button } from '@/components/ui/Button'
import { Feedback } from './Feedback'
import { Input } from '@/components/ui/Input'
import { useFormSubmission } from '@/hooks/useFormSubmission'
import { HTMLAttributes } from 'react'
import { classMerger } from '@/utils/classMerger'

/**
 * SubscribeForm component allows users to subscribe with their email.
 * It manages form submission state using useFormStatus hook.
 * @returns A JSX element representing the subscription form.
 * @example
 * <SubscribeForm />
 */
export const SubscribeForm = ({
  className,
  ...props
}: HTMLAttributes<HTMLFormElement>) => {
  const { email, pending, feedback, handleEmail, handleSubmit } =
    useFormSubmission()

  return (
    <form
      onSubmit={handleSubmit}
      className={classMerger(
        'w-full grid grid-cols-1 gap-y-4 md:grid-cols-3 md:gap-x-4',
        className,
      )}
      {...props}
    >
      <Input
        type="email"
        name="email"
        value={email}
        disabled={pending}
        autoComplete="email"
        onChange={handleEmail}
        placeholder="email@example.com"
        className="md:col-span-2"
      />
      <Button type="submit" disabled={pending} className="w-full font-semibold">
        {pending ? 'Submitting...' : 'Get Started For Free'}
      </Button>
      <Feedback {...feedback} />
    </form>
  )
}
