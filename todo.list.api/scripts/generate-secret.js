import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const envPath = path.resolve(".env");
const secret = randomBytes(64).toString("hex");

let content = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";

if (/^JWT_SECRET=.*/m.test(content)) {
  content = content.replace(/^JWT_SECRET=.*/m, `JWT_SECRET=${secret}`);
} else {
  const prefix = content && !content.endsWith("\n") ? "\n" : "";
  content += `${prefix}JWT_SECRET=${secret}\n`;
}

fs.writeFileSync(envPath, content, "utf8");
console.log("JWT_SECRET berhasil dibuat di .env");
