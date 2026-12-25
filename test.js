const fs = require("fs");
const {
  removeExtraSpaces,
  fixOddCharacters,
  joinLines,
  removeCitations
} = require("./rules.js");

for (const n of [1, 2, 3]) {
  const read = (type) =>
    fs.readFileSync(`${__dirname}/samples/sample${n}-${type}.txt`, "utf8");

 const output = removeExtraSpaces(
  removeCitations(
    joinLines(removeExtraSpaces(fixOddCharacters(read("input"))))
  )
);
  const expected = removeExtraSpaces(read("expected"));

  console.log(`sample${n}:`, output === expected ? "PASS" : "FAIL");
  fs.writeFileSync(`${__dirname}/samples/sample${n}-output.txt`, output);
}