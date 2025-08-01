// creating a server that runs on port 3000 and responds with <h1>Hello Node!!!!</h1> when a request is made to http://localhost:3000
// first I import the http module which is core/built-in nodejs module
const http = require("http");

// create my server using the creatServer method that takes in a callback function, 
// which in turn takes in two parameters the request and response
const server = http.createServer((req, res) => {
    // set request header
    res.writeHead(200, {"Content-Type":"text/html"});
    res.end("<h1>Hello Node!!!!</h1>\n")
})
// Defining the port to listen to
const PORT = 3000

// connect server to listen to port 3000 and log a message on the console

server.listen(PORT, () => {
    console.log(`server is running on port ${PORT} `)
})
