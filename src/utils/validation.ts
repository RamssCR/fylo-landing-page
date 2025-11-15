/**
 * Validates if the provided string is a valid email format.
 * @param email - The email string to validate.
 * @returns True if the email is valid, false otherwise.
 * @example
 * isValidEmail("example@example.com") // true
 * @example
 * isValidEmail("invalid-email") // false
 */
export const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
