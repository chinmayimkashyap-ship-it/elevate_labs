// Prints today's chai, read from recipe.txt
const fs = require("fs");
const path = require("path");

console.log("Today's chai");
console.log(fs.readFileSync(path.join(__dirname, "recipe.txt"), "utf8"));
