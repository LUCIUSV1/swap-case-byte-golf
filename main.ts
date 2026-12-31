const fs = require("node:fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
fs.writeFileSync("/output/" + name.slice(0, -2) + "out",
  text.replace(/[a-z]/gi, (c) => (c <= "Z" ? c.toLowerCase() : c.toUpperCase())));
