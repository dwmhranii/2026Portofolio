"use client";

import { useState, useEffect } from "react";

interface TypewriterOptions {
  words: readonly string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseMs?: number;
  loop?: boolean;
}

export function useTypewriter({
  words,
  typeSpeed = 80,
  deleteSpeed = 45,
  pauseMs = 2000,
  loop = true,
}: TypewriterOptions) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[wordIndex % words.length];

    if (isPaused) {
      const timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseMs);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayed(currentWord.slice(0, displayed.length + 1));
          if (displayed.length + 1 === currentWord.length) {
            if (loop || wordIndex < words.length - 1) {
              setIsPaused(true);
            }
          }
        } else {
          setDisplayed(currentWord.slice(0, displayed.length - 1));
          if (displayed.length === 0) {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deleteSpeed : typeSpeed
    );

    return () => clearTimeout(timeout);
  }, [
    displayed,
    isDeleting,
    isPaused,
    wordIndex,
    words,
    typeSpeed,
    deleteSpeed,
    pauseMs,
    loop,
  ]);

  return { displayed, isComplete: displayed === words[wordIndex % words.length] };
}
