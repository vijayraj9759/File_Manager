const { describe, it } = require("node:test");
const assert = require("node:assert");
const { extractFiles } = require("../src/extract_files");

describe("extract_files", () => {
  it("should return null data and valid is false", () => {
    const actual = extractFiles("/Users/vijayyadav/workspace/file_manager");
    const expected = {
      data: {
        files: [
          ".gitignore",
          "geometry.js",
          "index.js",
          "main.js",
          "package-lock.json",
          "package.json",
        ],
        directories: [".git", "node_modules", "src", "test"],
      },
      valid: true,
    };

    assert.deepStrictEqual(actual, expected);
  });

  it("should return files and directories in a data object with valid true", () => {
    const actual = extractFiles("/Users/vijayyadav/workspace/file");
    const expected = {
      data: null,
      valid: false,
    };

    assert.deepStrictEqual(actual, expected);
  });
});
