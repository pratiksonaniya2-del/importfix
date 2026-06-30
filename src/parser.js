const fs = require("fs");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

function getImports(filePath) {
  const code = fs.readFileSync(filePath, "utf8");

  const ast = parser.parse(code, {
    sourceType: "module",
    plugins: ["jsx", "typescript"],
  });

  const imports = [];

  traverse(ast, {
    ImportDeclaration(path) {
      imports.push(path.node.source.value);
    },
  });

  return imports;
}

module.exports = getImports;