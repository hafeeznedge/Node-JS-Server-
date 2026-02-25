const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const DATA_FILE = "./properties.json";

// read JSON
function readData() {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

// write JSON
function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {

    // ROUTE: homepage
    if (req.url === "/" && req.method === "GET") {
        fs.readFile("./public/index.html", (err, data) => {
            res.writeHead(200, {"Content-Type": "text/html"});
            res.end(data);
        });
    }

    // ROUTE: CSS
    else if (req.url === "/style.css") {
        fs.readFile("./public/style.css", (err, data) => {
            res.writeHead(200, {"Content-Type": "text/css"});
            res.end(data);
        });
    }

    // ROUTE: JS
    else if (req.url === "/script.js") {
        fs.readFile("./public/script.js", (err, data) => {
            res.writeHead(200, {"Content-Type": "application/javascript"});
            res.end(data);
        });
    }

    // ROUTE: GET JSON properties
    else if (req.url === "/api/properties" && req.method === "GET") {
        const data = readData();
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(data));
    }

    // ROUTE: ADD new property (WRITE JSON)
    else if (req.url === "/api/add" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            const newItem = JSON.parse(body);

            const data = readData();
            data.push(newItem);
            writeData(data);

            res.writeHead(200);
            res.end("Property Added");
        });
    }

    else {
        res.writeHead(404);
        res.end("Not Found");
    }

});

server.listen(PORT, () =>
    console.log(`Server running at http://localhost:${PORT}`)
);