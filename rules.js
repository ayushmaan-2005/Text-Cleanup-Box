function removeExtraSpaces(text) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function fixOddCharacters(text) {
  return text.normalize("NFKC").replace(/\u00AD/g, "");
}

function joinLines(text) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/(\p{L})-\n(\p{Ll})/gu, "$1$2")
    .replace(/([^\n])\n(?=\p{Ll})/gu, "$1 ")
    .replace(/^(.{40,}[\p{Ll},])\n(?=\p{Lu})/gmu, "$1 ")
    .replace(/^(.{80,}\.(?:\[[\d,–\- ]+\])?)\n(?=\p{Lu})/gmu, "$1 ");
}

function removeCitations(text) {
  return text.replace(/\[\d+(?:\s*[,–-]\s*\d+)*\]/g, "");
}

if (typeof module !== "undefined") {
  module.exports = { removeExtraSpaces, fixOddCharacters, joinLines, removeCitations };
}