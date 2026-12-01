<p align="center">
  <img src="docs/home-demo.gif" alt="Animated home page: a pixel-art crab walks to the keyboard, types R-U-S-T and jumps onto the PLAY NOW button" width="100%">
</p>

# Guessing Game (Rust)

A small command-line word-guessing game (hangman style) written in Rust as part of lesson 01 of my Rust bootcamp.

The program picks a random word, shows it as underscores, and asks for one letter at a time. A correct letter is revealed in every position where it appears. A wrong letter costs one of three lives. Invalid input (empty, more than one character, non-letters) and repeated wrong letters are rejected without costing a life.

It looks like a small exercise, but the core of it is array manipulation logic, which is where most of my learning happened.

## Demo

Example session for the word "Ball" (output shortened):

```text
===========================================

YOUR LIFE: 3
Type a letter and press Enter:
l
You selected the letter: l

You are correct!
The word that you are trying to guess is: __ll
===========================================

YOUR LIFE: 3
Type a letter and press Enter:
z
You lost 1 point of life
You type a wrong letter!
===========================================

YOUR LIFE: 2
Type a letter and press Enter:
z
You already type: z
```

## Project structure

This is a monorepo with two parts:

```text
.
├── backend/            # Rust game (will become an HTTP API)
├── frontend/           # Next.js web interface
└── docker-compose.yml  # Runs both for development
```

## Run it

### With Docker (backend + frontend together)

Requires Docker with Compose v2 (on Windows, Docker Desktop with WSL integration turned on).

```bash
docker compose up --build
```

- Frontend: http://localhost:3000 (Next.js dev server, reloads on save)
- Backend: port 8080, rebuilt and restarted by `watchexec` when a `.rs` file or `Cargo.toml` changes

While the backend is still a terminal game, play it inside the container with `docker attach guess-word-game-backend-1` (detach with `Ctrl+P`, `Ctrl+Q`). Once it becomes an HTTP API, it must listen on `0.0.0.0:8080`, not `127.0.0.1`, to be reachable from outside the container.

After changing `frontend/package.json`, rebuild the image and refresh the `node_modules` volume with `docker compose up --build -V`.

### Backend

Requires Rust 1.85 or newer (the project uses edition 2024).

```bash
cd backend
cargo run
```

### Frontend

Requires Node.js 20.9 or newer.

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000.

## How it works

1. A word is chosen at random from a list using the `rand` crate.
2. The word is converted into a `Vec<char>`, and a second `Vec<char>` is created with one `_` per letter.
3. In a loop, the player types a letter. The input is trimmed and validated: it must not be empty, must have exactly one character and must be a letter. Otherwise the game explains why and asks again.
4. The valid letter is lowercased. If it was already tried (and was wrong), the game warns the player and starts the next round without a penalty.
5. If the letter exists in the word, every matching position in the hidden array is replaced by that letter.
6. If it does not exist, the letter is stored in a third array of tried letters and the player loses a life.
7. The loop ends when the player runs out of lives or the hidden array equals the word.

## The logic challenge

The goal was not the game itself, but working out how to represent and manipulate the data. The main problems I had to solve:

| Problem | Approach |
|---|---|
| Strings cannot be indexed in Rust (`s[0]` does not compile) | Convert the word to a `Vec<char>` with `.chars().collect()` |
| Create an array of `_` with the same length as the word | `vec!['_'; n]` with `.chars().count()` for the length |
| Check whether a letter exists in the word | `.contains(&letter)` on the `Vec<char>` |
| Find where a letter is, including repeated letters (`l` in "ball") | Loop with `.iter().enumerate()` instead of `.position()`, which only returns the first match |
| Reveal the letter in the hidden array | Use the index found in the word to assign `hidden[i] = letter`, since both arrays share the same length |
| Detect that the player won | Compare the two `Vec<char>` values directly with `!=` |
| Combine "has lives" and "word not complete" | A compound loop condition using `&&`, after working out why `||` kept the game running when it should have stopped |
| Reject bad input (empty line, several characters, digits or symbols) | Read first, then validate the trimmed input in order (`is_empty`, `.chars().count() != 1`, `.is_alphabetic()`), using `continue` after each message. My first version validated before reading and looped forever, which taught me that order matters |
| Do not punish a repeated letter | A third `Vec<char>` of tried letters, checked with `.contains()` before the guess is processed, using `continue` to skip the round |

## Rust concepts I practiced

- **Ownership and types:** `String` vs `&str` vs `char`, and why `&&str` cannot be assigned to a `String` (fixed with `.to_string()`). The same idea came back when I tried to push a whole `String` into a `Vec<char>`.
- **Scope:** variables declared inside a loop are recreated on every iteration, so state such as the hidden word, the tried letters and the lives has to live outside the loop.
- **Control flow:** compound conditions with `&&`, and `continue` to skip a round.
- **Borrowing:** `&` vs `&mut` (`read_line` needs `&mut`), and why a slice from `.trim()` cannot be kept while the original `String` is being modified.
- **Input validation:** Rust has no try/catch, so absent or invalid values are handled explicitly with `Option`, `match` and early `continue`.
- **`Option` handling:** `if let Some(...) = ... else`, and why `.unwrap()` is risky on user input.
- **Initialization rules:** the compiler rejects variables that might be uninitialized on some code path.
- **Iterators:** `.iter()`, `.enumerate()`, `.chars()`, `.collect()` and the need to tell `collect` its target type.
- **Dependencies:** adding a crate with Cargo, and noticing that `rand` 0.9 renamed APIs from 0.8 (`rand::rng()` and `IndexedRandom`).
- **Reading compiler errors:** a typo in a variable name, missing semicolons and mismatched types were all diagnosed by reading the error output.

## Next steps

- Refactor `main` into small, single-purpose functions (reading and validating input, revealing a letter, checking for a win, printing status), then move them into separate modules (`src/game.rs`, `src/input.rs`), leaving `main` as a short orchestrator.
- Cover the pure functions with unit tests (`cargo test`).
- Store every new letter as tried, not only the wrong ones (today a correct letter typed twice is not detected).
- Add win and lose messages at the end of the game and show the progress after every guess.

## Tech

- Rust (edition 2024)
- Next.js (frontend)
- [`rand`](https://crates.io/crates/rand) 0.9

## Notes on how I learned this

I wrote the code myself and used an AI assistant as a tutor to explain compiler errors and Rust concepts, with examples from other scenarios, so that I fixed my own code rather than receiving the solution.
