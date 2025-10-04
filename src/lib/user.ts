'use client'

export const getCurrentUser = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('username')
  }
  return null
}

export const setCurrentUser = (username: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('username', username)
  }
}

export const clearCurrentUser = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('username')
  }
}