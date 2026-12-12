const fs = require("fs");

const DEBUG = false;
const prevLog = console.log;

const newLog = (...x) => {
  DEBUG && prevLog(...x);
};

console.log = newLog;

const extractFiles = (path) => {
  if (!fs.existsSync(path)) return { data: null, valid: false };

  const files = fs.readdirSync(path, { withFileTypes: true });
  const data = { files: [], directories: [] };

  files.forEach((file) => {
    if (file.isDirectory()) data.directories.push(file.name);
    if (file.isFile()) data.files.push(file.name);
  });

  return { data, valid: true };
};

module.exports = {
  extractFiles,
};
