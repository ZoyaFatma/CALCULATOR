
// Getting HTML elements
let inputslider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("SliderValue");
let passbox = document.getElementById("passbox");
let generateBtn = document.querySelector(".generate-btn");

// Updating password length when slider moves
sliderValue.textContent = inputslider.value;

inputslider.addEventListener("input", function() {
    sliderValue.textContent = inputslider.value;
});

// Generate Password
generateBtn.addEventListener("click", function() {

    // Character collections
    let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowercase = "abcdefghijklmnopqrstuvwxyz";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    // Empty character collection
    let allChars = "";
    let password = "";

    // Checking selected checkboxes
    let includeUppercase = document.getElementById("uppercase").checked;
    let includeLowercase = document.getElementById("lowercase").checked;
    let includeNumbers = document.getElementById("numbers").checked;
    let includeSymbols = document.getElementById("symbols").checked;

    // Adding selected characters
    if (includeUppercase) {
        allChars += uppercase;
        password += uppercase[Math.floor(Math.random() * uppercase.length)];
    }

    if (includeLowercase) {
        allChars += lowercase;
        password += lowercase[Math.floor(Math.random() * lowercase.length)];
    }

    if (includeNumbers) {
        allChars += numbers;
        password += numbers[Math.floor(Math.random() * numbers.length)];
    }

    if (includeSymbols) {
        allChars += symbols;
        password += symbols[Math.floor(Math.random() * symbols.length)];
    }

    // Check if at least one option is selected
    if (allChars === "") {
        alert("Please select at least one option!");
        return;
    }

    // Getting password length
    let passwordLength = Number(inputslider.value);

    // Generating remaining characters
    while (password.length < passwordLength) {
        let randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    // Shuffling password characters
    password = password.split("");

    for (let i = password.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [password[i], password[j]] = [password[j], password[i]];
    }

    // Displaying generated password
    passbox.value = password.join("");

});
