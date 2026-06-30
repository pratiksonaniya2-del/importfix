const fs = require("fs");
const path = require("path");

function scan(dir, files = []) {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);

    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      if (item !== "node_modules" && item !== ".git") {
        scan(fullPath, files);
      }
    } else {
      if (
        fullPath.endsWith(".js") ||
        fullPath.endsWith(".jsx") ||
        fullPath.endsWith(".ts") ||
        fullPath.endsWith(".tsx")
      ) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

module.exports = scan;
