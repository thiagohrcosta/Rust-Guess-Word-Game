use std::io;
use rand::seq::IndexedRandom;
fn main() {
    let words = vec!["Ball", "Bat", "Glove", "Racket"];
    let mut typed_letters: Vec<char> = Vec::new();
    let mut life: u8 = 3;

    let selected_word: String;

    selected_word = find_next_word(words);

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

        let input = guess.trim();

        if !cannot_be_blank(input) || !char_is_allowed(input) {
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

            add_typed_letters(&mut typed_letters, &guess);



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

    final_message(life);
}

fn char_is_allowed(input: &str) -> bool {
    if input.chars().count() != 1 {
        println!("Type exactly one letter.");
        return false;
    }

    if !input.chars().next().unwrap().is_alphabetic() {
        println!("Only letters are allowed.");
        return false;
    }

    true
}

fn cannot_be_blank(input: &str) -> bool {
    if input.is_empty() {
        println!("Type some letter to continue.");
        return false;
    }

    true
}

fn final_message(life: u8) {
    if life > 0 {
        println!("Congratulations! You Won!");
    } else {
        println!("Sorry, you running out of lifes. Try again!!!");
    }
}

fn find_next_word(words: Vec<&str>) -> String {
    let mut rng = rand::rng();
    let selected_word: String;

    if let Some(word) = words.choose(&mut rng) {
        selected_word = word.to_string();
        return selected_word;
    } else {
        panic!("Words list is empty or other error!");
    }
}

fn add_typed_letters(typed_letters: &mut Vec<char>, guess: &String) {
    typed_letters.push(guess.trim().to_lowercase().chars().next().unwrap());
}