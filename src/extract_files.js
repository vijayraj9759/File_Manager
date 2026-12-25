const fs = require("fs");
const pt = require("path");

const DEBUG = true;
const prevLog = console.log;

const newLog = (...x) => {
  DEBUG && prevLog(...x);
};

console.log = newLog;

const extractFiles = (path) => {
  if (!fs.existsSync(path)) return { data: null, valid: false };

  const files = fs.readdirSync(path, { withFileTypes: true });
  const data = [];

  files.forEach((file) => {
    const entry = {
      name: file.name,
      path: pt.join(file.parentPath, file.name),
      type: file.isDirectory() ? "directory" : "file",
    };
    data.push(entry);
  });

  return { data, valid: true };
};

// console.log(extractFiles("/users/vijayyadav"));

module.exports = {
  extractFiles,
};
