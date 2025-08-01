// This task requires to use the file methods to create a file as well as read the file and output content to the console

// import the fs module
const fs = require("fs");

// using the writeFile method to create and put in the file content
fs.writeFile("welcome.txt",  "Hello Node", (err) => {
    // catches and logs any error during the process of creating and writing into the file
    if (err) {
        return console.error('Error writing to welcome.txt:', err);
    }
    // if successful logs out a success message
    console.log('welcome.txt created with content: "Hello Node"');
    // this line of code, reads the content of the welcome.txt using readFile, an asynchronous method
    // logs the content to the console
    fs.readFile("welcome.txt", (err, data) => {
        // if there was an error logs it
        if (err) return console.error("Could read content of welcome.txt: ", err);
        // if successful content is displayed in the console.
        console.log(data.toString());
    });
});


