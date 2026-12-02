#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum GameStatus {
  InProgress,
  Won,
  Lost,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum GuessError {
  Empty,
  NotSingleLetter,
  NotAlphabetic,
  AlreadyGuessed(char),
  GameOver,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum GuessOutcome {
  Hit,
  Miss,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Game {
  word: String,
  guessed: Vec<char>,
  lives: u8,
}

const MAX_LIVES: u8 = 3;

impl Game {
  pub fn new(word: &str) -> Self {
    Self {
      word: word.to_lowercase(),
      guessed: Vec::new(),
      lives: MAX_LIVES,
    }
  }

  pub fn from_parts(word: String, guessed: Vec<char>, lives: u8) -> Self {
    Self {
      word: word.to_lowercase(),
      guessed: guessed,
      lives: lives,
    }
  }

  pub fn word(&self) -> &str {
    &self.word
  }

  pub fn guessed(&self) -> &[char] {
    &self.guessed
  }

  pub fn lives(&self) -> u8 {
    self.lives
  }
}

#[cfg(test)]
mod tests {
  use super::*;

  #[test]
  fn new() {
    let game = Game::new("Movie");

    assert_eq!(game.word(), "movie");
  }
}