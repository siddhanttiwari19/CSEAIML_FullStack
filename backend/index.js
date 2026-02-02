// console.log("our first js program runs!");
const http = require("http");

const server = http.createServer((req, res) => {    
    res.end("Hello from the backend side");
});
const PORT= 3003;
server.listen(PORT, () => {
    console.log(`Server is running  on port  http://localhost:${PORT}...`);
});
