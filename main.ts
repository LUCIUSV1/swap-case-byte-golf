const fs = require("node:fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  letter >= "a" ? letter.toUpperCase() : letter.toLowerCase(),
);
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
