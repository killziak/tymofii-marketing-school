const fs = require("fs");
const http = require("http");
const path = require("path");

const rootDir = __dirname;
const dataDir = path.join(rootDir, "data");
const stateFile = path.join(dataDir, "progress.json");
const port = Number(process.env.PORT || 5173);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

fs.mkdirSync(dataDir, { recursive: true });

const server = http.createServer((req, res) => {
  if (req.url === "/api/state" && req.method === "GET") {
    return sendJson(res, readState());
  }

  if (req.url === "/api/state" && req.method === "PUT") {
    return readBody(req, res, (body) => {
      try {
        const parsed = JSON.parse(body || "{}");
        fs.writeFileSync(stateFile, JSON.stringify(parsed, null, 2));
        sendJson(res, { ok: true });
      } catch {
        sendJson(res, { ok: false, error: "Invalid JSON" }, 400);
      }
    });
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    return res.end("Method not allowed");
  }

  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(rootDir, safePath === "/" ? "index.html" : safePath);

  if (!filePath.startsWith(rootDir)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404);
      return res.end("Not found");
    }
    res.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream"
    });
    if (req.method === "HEAD") return res.end();
    res.end(data);
  });
});

server.listen(port, () => {
  console.log(`Course site running at http://localhost:${port}`);
});

function readState() {
  try {
    return JSON.parse(fs.readFileSync(stateFile, "utf8"));
  } catch {
    return {};
  }
}

function readBody(req, res, callback) {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 1_000_000) {
      res.writeHead(413);
      res.end("Too large");
      req.destroy();
    }
  });
  req.on("end", () => callback(body));
}

function sendJson(res, data, status = 200) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}
