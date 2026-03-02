import { useState, useEffect } from 'react'

/**
 * Typing effect hook — cycles through an array of words
 * @param {string[]} words - Words to cycle through
 * @param {number}   speed - Typing speed in ms per character
 * @param {number}   pause - Pause duration after fully typed word
 */
export function useTypingEffect(words, speed = 85, pause = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]
    let timeout

    if (!isDeleting && charIndex < currentWord.length) {
      timeout = setTimeout(() => setCharIndex(c => c + 1), speed)
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), pause)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(c => c - 1), speed / 2)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setWordIndex(i => (i + 1) % words.length)
    }

    setDisplayed(currentWord.slice(0, charIndex))
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, wordIndex, words, speed, pause])

  return displayed
}
