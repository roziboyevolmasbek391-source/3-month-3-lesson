const fs = require("fs");
const path = require("path");

const backupFolder = "backup";

if (!fs.existsSync(backupFolder)) fs.mkdirSync(backupFolder);

fs.readdirSync(".")
  .filter(f => f.endsWith(".json"))
  .forEach(f => fs.copyFileSync(f, path.join(backupFolder, f)));

console.log("Barcha .json fayllar backup papkaga nusxalandi!");
