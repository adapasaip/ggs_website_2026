#!/usr/bin/env node


import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log("🚀 Starting Gagellan Services...\n");

const rootDir = __dirname;
const backendEntry = path.join(rootDir, "server", "server.js");

// Start Backend (port 5000)
console.log("📡 Starting Backend Server (port 5000)...");
const backend = spawn(process.execPath, [backendEntry], {
  cwd: rootDir,
  stdio: "inherit",
  shell: false, // IMPORTANT: prevents path/escaping issues
  env: {
    ...process.env,
    PORT: "5000"
  }
});

// Start Frontend (port 3000)
console.log("\n📱 Starting Frontend Server (port 3000)...");
const frontend = spawn("npm", ["start"], {
  cwd: rootDir,
  stdio: "inherit",
  shell: true, // npm on Windows works best with shell:true
  env: {
    ...process.env,
    PORT: "3000"
  }
});

backend.on("close", (code) => console.log(`Backend exited with code ${code}`));
frontend.on("close", (code) => console.log(`Frontend exited with code ${code}`));

process.on("SIGINT", () => {
  console.log("\n\nShutting down services...");
  try { backend.kill("SIGINT"); } catch {}
  try { frontend.kill("SIGINT"); } catch {}
  process.exit(0);
});
