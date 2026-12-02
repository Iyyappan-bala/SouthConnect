"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { URLSearchParams } = require("url");

const host = "127.0.0.1";
const port = Number(process.env.PORT || 8767);
const root = __dirname;

const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  "/script.js": ["script.js", "text/javascript; charset=utf-8"]
};

function json(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
}

function validate(data) {
  if (!["name", "email", "phone", "message", "contactMethod", "inquiryType"].every((key) => data[key]?.trim())) return "All required fields must be completed.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Enter a valid email address.";
  if (!/^\d{10}$/.test(data.phone)) return "The phone number must contain exactly 10 digits.";
  if (!["Email", "Phone", "Both"].includes(data.contactMethod)) return "Select a valid contact method.";
  if (!["General Inquiry", "Support Request", "Feedback"].includes(data.inquiryType)) return "Select a valid inquiry type.";
  return null;
}

http.createServer((request, response) => {
  if (request.method === "POST" && request.url === "/api/contact") {
    let body = "";
    request.on("data", (chunk) => { body += chunk; });
    request.on("end", () => {
      const data = Object.fromEntries(new URLSearchParams(body));
      const error = validate(data);
      if (error) return json(response, 400, { ok: false, message: error });
      console.log(`[POST] ${data.inquiryType} via ${data.contactMethod}`);
      return json(response, 200, { ok: true, message: "Your message was received successfully through POST." });
    });
    return;
  }

  const pathname = request.url.split("?")[0];
  if (!files[pathname]) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  const [filename, contentType] = files[pathname];
  fs.readFile(path.join(root, filename), (error, content) => {
    if (error) { response.writeHead(500); response.end("Unable to load file"); return; }
    response.writeHead(200, { "Content-Type": contentType, "Cache-Control": "no-store" });
    response.end(content);
  });
}).listen(port, host, () => console.log(`SouthConnect running at http://${host}:${port}/`));
