const http = require('http')
const server = http.createServer((req, res) => {
    res.end("Good MORNING");
});
http.createServer((req, res) => {
    res.end("I am Wolverine")
});
server.listen(8080, () => {
    console.log("Server Running");
})