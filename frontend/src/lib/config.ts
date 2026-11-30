const REPO_URL = "https://github.com/thiagohrcosta/Rust-Guess-Word-Game";

export const siteConfig = {
  name: "Guess the Word",
  tagline: "A word guessing game with a Rust backend",
  description: "Think fast. Find the word. Beat the mystery. A hangman-style word guessing game with a Rust backend and a Next.js frontend.",
  repoUrl: REPO_URL,
  releasesUrl: `${REPO_URL}/releases`,
} as const;

/** Base URL of the Rust game API (see backend/). */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
