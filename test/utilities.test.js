const { describe, it } = require("node:test");
const assert = require("node:assert");
const { extractFiles } = require("../src/extract_files");

describe("extract_files", () => {
  it("should return null data and valid is false", () => {
    const actual = extractFiles("/Users/vijayyadav/workspace/file_manager");
    const expected = {
      data: [
        {
          name: ".git",
          path: "/Users/vijayyadav/workspace/file_manager/.git",
          type: "directory",
        },
        {
          name: ".gitignore",
          path: "/Users/vijayyadav/workspace/file_manager/.gitignore",
          type: "file",
        },
        {
          name: "geometry.js",
          path: "/Users/vijayyadav/workspace/file_manager/geometry.js",
          type: "file",
        },
        {
          name: "index.js",
          path: "/Users/vijayyadav/workspace/file_manager/index.js",
          type: "file",
        },
        {
          name: "main.js",
          path: "/Users/vijayyadav/workspace/file_manager/main.js",
          type: "file",
        },
        {
          name: "node_modules",
          path: "/Users/vijayyadav/workspace/file_manager/node_modules",
          type: "directory",
        },
        {
          name: "package-lock.json",
          path: "/Users/vijayyadav/workspace/file_manager/package-lock.json",
          type: "file",
        },
        {
          name: "package.json",
          path: "/Users/vijayyadav/workspace/file_manager/package.json",
          type: "file",
        },
        {
          name: "src",
          path: "/Users/vijayyadav/workspace/file_manager/src",
          type: "directory",
        },
        {
          name: "test",
          path: "/Users/vijayyadav/workspace/file_manager/test",
          type: "directory",
        },
      ],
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
