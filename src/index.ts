// import os from "os";
import http from "http";
//server in mem object
const users = [
    {id : 1, name: "Alice"},
    {id : 2, name: "Bob"},
    {id : 3, name: "Charlie"}
]
const server = http.createServer((req, res) => {
    const {method, url, headers} = req
    if (req.url === "/users" && method === "GET") {
        res.statusCode = 200;
        res.setHeader("content-type", "application/json");
        return res.end(JSON.stringify(users));
    }
    if (req.url === "/users" && method === "POST") {
        res.statusCode = 201;
        res.setHeader("content-type", "application/json");
        let body = "";
        return res.end(JSON.stringify({message: "User Created", user: {id: 4, name: "Abc"}}));
    }
    res.statusCode = 404;
    return res.end();
})

server.listen(8080, () => {
    console.log("server is listening on the port 8080",8080)
})
// console.log(`system Information: ${os.type()} ${os.release()}`)
// console.log(`CPU cores: ${os.cpus().length}`)
// console.log(`Total Memory: ${(os.totalmem() / (1024 * 1024 * 1024)).toFixed(2)} GB`)
// import fs from "fs";
// fs.appendFile("Logs.txt", "Log entry\n", (err) => {
//     if (err) {
//         console.error("error writing to file", err);
//     }
//     else {
//         console.log("Asynchronous Log entry added")
//     }
// })

// fs.appendFileSync(`LogsSync.txt`, `Synchronous Log entry at: ${new Date().toISOString()}\n`)
// console.log("Synchronous Log Entry added")

