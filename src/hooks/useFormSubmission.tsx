'use client'
import { type ChangeEvent, type FormEvent, useState } from 'react'
import { FeedbackProps } from '@/types/feedback'
import { FEEDBACK_DISPLAY_TIME } from '@/utils/constants'
import { isValidEmail } from '@/utils/validation'
import { useFormStatus } from 'react-dom'

/**
 * Custom hook to manage form submission state and logic.
 * @returns An object containing form state and handlers.
 * @example
 * const { email, pending, feedback, handleEmail, handleSubmit } = useFormSubmission();
 */
export const useFormSubmission = () => {
  const { pending } = useFormStatus()
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState<FeedbackProps>({
    type: null,
    message: '',
  })

  /**
   * Handles email input changes.
   * @param e - The change event object.
   * @returns void
   * @example
   * handleEmail(event)
   */
  const handleEmail = (e: ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value)

  /**
   * Resets the form state including email and feedback message.
   * @example
   * reset()
   */
  const reset = () => setFeedback({ type: null, message: '' })

  /**
   * Handles form submission.
   * @param e - The form event object.
   * @returns void
   * @example
   * handleSubmit(event)
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!isValidEmail(email))
      return setFeedback({
        type: 'error',
        message: 'Please enter a valid email address.',
      })

    setFeedback({ type: 'success', message: 'Thank you for subscribing!' })
    setEmail('')
    setTimeout(() => reset(), FEEDBACK_DISPLAY_TIME)
  }

  return {
    email,
    pending,
    feedback,
    handleEmail,
    handleSubmit,
  }
}
