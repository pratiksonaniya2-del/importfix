const fs = require("fs");
const path = require("path");

function checkInstalled(packageName) {
  const packageJsonPath = path.join(process.cwd(), "package.json");

  if (!fs.existsSync(packageJsonPath)) {
    return false;
  }

  const packageJson = JSON.parse(
    fs.readFileSync(packageJsonPath, "utf8")
  );

  const dependencies = packageJson.dependencies || {};
  const devDependencies = packageJson.devDependencies || {};

  return (
    dependencies[packageName] ||
    devDependencies[packageName]
  );
}

module.exports = checkInstalled;