// Task: Create a function that generates random passwords using the third party module generate-password
// console.log() the generated password.

// Import the generate-password package
const generatePassword = require('generate-password');

// Line 2: Create a function to generate a password
const generateRandomPassword = () => {
  // Line 3: Use the generate() method to create a password
  const password = generatePassword.generate({
    length: 12,        // Length of the password
    numbers: true,     // Include numbers
    symbols: true,     // Include symbols
    uppercase: true,   // Include uppercase letters
    lowercase: true    // Include lowercase letters
  });

  // Line 4: Log the generated password to the console
  console.log('Generated Password:', password);
}

// Line 5: Call the function to generate and display the password
generateRandomPassword();