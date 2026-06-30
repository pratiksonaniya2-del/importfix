const { distance } = require("fastest-levenshtein");

const commonPackages = [
  "axios",
  "express",
  "react",
  "react-dom",
  "mongoose",
  "lodash",
  "jsonwebtoken",
  "bcrypt",
  "dotenv",
  "cors",
  "chalk",
  "commander",
  "ora",
  "typescript",
  "next",
  "vite",
  "tailwindcss",
];

function suggestPackage(packageName) {
  let bestMatch = null;
  let minDistance = Infinity;

  for (const pkg of commonPackages) {
    const d = distance(packageName, pkg);

    if (d < minDistance) {
      minDistance = d;
      bestMatch = pkg;
    }
  }

  if (minDistance <= 3) {
    return bestMatch;
  }

  return null;
}

module.exports = suggestPackage;
