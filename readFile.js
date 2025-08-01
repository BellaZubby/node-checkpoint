// TASK: create a program that reads and console.log data from hello.txt

// using the readFile for asynchronous operation to read file content if file exist
fs.readFile("hello.txt", (err, data) => {
      // if there was an error logs it
        if (err) return console.error("Could read content of hello.txt: ", err);
        // if successful content is displayed in the console.
        console.log(data.toString());
} )