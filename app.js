const http = require("http");
const fs = require("fs");
const { getAccountCount } = require("./utils");

const accounts = JSON.parse(fs.readFileSync("./data/accounts.json", "utf-8"));

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(
      `Сервер Node.js работает! Счетов в базе: ${getAccountCount(accounts)}`,
    );
    return;
  }

  if (req.method === "GET" && req.url === "/api/accounts") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(accounts));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Маршрут не найден" }));
});

const port = process.env.PORT || 3000;

server.listen(port, "0.0.0.0", () => {
  console.log(`Сервер запущен на порту ${port}`);
});
