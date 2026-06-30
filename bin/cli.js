#!/usr/bin/env node
const getImports = require("../src/parser");
const scan = require("../src/scanner");
const checkInstalled = require("../src/checkInstalled");
const suggestPackage = require("../src/suggestPackage");

console.log("🚀 ImportFix v1.0.0\n");

console.log("🔍 Scanning project...\n");

const files = scan(process.cwd());

console.log(`✅ Found ${files.length} JavaScript/TypeScript files\n`);

files.forEach((file) => {
  console.log("\n📄 " + file);

  const imports = getImports(file);

  if (imports.length === 0) {
    console.log("   No imports found.");
  } else {
    imports.forEach((imp) => {
      if (checkInstalled(imp)) {
        console.log("   ✅ " + imp);
      } else {
        const suggestion = suggestPackage(imp);

        console.log("❌ " + imp + " (Not Installed)");

        if (suggestion) {
          console.log("💡 Did you mean: " + suggestion + "?");
        }
      }
    });
  }
});
