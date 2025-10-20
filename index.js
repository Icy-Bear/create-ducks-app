#!/usr/bin/env node

import fs from "fs";
import path from "path";

const projectName = process.argv[2];

if (!projectName) {
  console.log("❌ Please provide a project name:");
  console.log("   npx create-ducks-app my-app");
  process.exit(1);
}

const projectPath = path.join(process.cwd(), projectName);

if (fs.existsSync(projectPath)) {
  console.log("❌ Folder already exists!");
  process.exit(1);
}

fs.mkdirSync(projectPath);
console.log(`🦆 Creating new Ducks app: ${projectName}`);

fs.writeFileSync(
  path.join(projectPath, "index.html"),
  `<h1>Welcome to ${projectName} 🦆</h1>`
);

console.log("✅ Done! Next steps:");
console.log(`   cd ${projectName}`);
