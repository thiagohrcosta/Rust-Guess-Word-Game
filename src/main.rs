use std::io;
use rand::seq::IndexedRandom;
fn main() {
    let words = vec!["Ball", "Bat", "Glove", "Racket"];
    let mut typed_letters: Vec<char> = Vec::new();
    let mut rng = rand::rng();
    let mut life: u8 = 3;

    let selected_word: String;

    if let Some(word) = words.choose(&mut rng) {
        selected_word = word.to_string();
    } else {
        println!("Error");
        return;
    }

    let formatted_selected_word: Vec<char> = selected_word.to_lowercase().chars().collect();
    let selected_word_length = selected_word.chars().count();
    let mut hidden_words: Vec<char> = vec!['_'; selected_word_length];
    
    while life > 0 && hidden_words != formatted_selected_word {
        println!("===========================================");
        println!("                                           ");
        println!("YOUR LIFE: {life}");
        println!("Type a letter and press Enter:");
        
        let mut guess: String = String::new();

        io::stdin()
            .read_line(&mut guess)
            .expect("Failed to read line");

        let is_allowed = guess.trim();

        if guess.trim().is_empty() {
            println!("Type some letter to continue.");
            continue;
        }

        if is_allowed.chars().count() != 1 {
            println!("Type exactly one letter.");
            continue;
        }

        if !is_allowed.chars().next().unwrap().is_alphabetic() {
            println!("Only letters are allowed.");
            continue;
        }

        let formatted_guessed_word = guess.trim().to_lowercase().chars().next().unwrap();

        if typed_letters.contains(&formatted_guessed_word) {
            println!("You already type: {formatted_guessed_word}");
            continue;
        }

        if formatted_selected_word.contains(&formatted_guessed_word) {
            for (i, c) in formatted_selected_word.iter().enumerate() {
                if *c == formatted_guessed_word {
                    hidden_words[i] = formatted_guessed_word;
                }
            }
            typed_letters.push(guess.trim().to_lowercase().chars().next().unwrap());

            println!("You selected the letter: {guess}");
            println!("You are correct!");

            let printed_hidden_words: String = hidden_words.iter().collect();

            println!("The word that you are trying to guess is: {printed_hidden_words}");
        } else {
            life -= 1;
            typed_letters.push(guess.trim().to_lowercase().chars().next().unwrap());
            println!("You lost 1 point of life");
            println!("You type a wrong letter!");
        }
    }
}
