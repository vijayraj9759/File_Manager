const fs = require("fs");
const path = require("path");

const isVisible = (entry) => {
  return !entry.name.startsWith(".");
};

const createExtensionSet = (entries) => {
  const extensions = new Set();

  entries.filter(isVisible).forEach((entry) => {
    const entryPath = path.join(entry.parentPath, entry.name);

    const status = fs.statSync(entryPath);
    if (status.isFile()) {
      const ext = entry.name.split(".").pop();
      extensions.add(ext);
    }
  });

  return extensions;
};

const createDirectories = (extensions, p) => {
  extensions.forEach((ext) => {
    const dirPath = path.join(p, ext);
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath);
  });
};

const updatePath = (entries) => {
  entries.filter(isVisible).forEach((entry) => {
    const entryPath = path.join(entry.parentPath, entry.name);
    const status = fs.statSync(entryPath);

    if (status.isFile()) {
      const ext = entry.name.split(".").pop();
      const destpath = path.join(entry.parentPath, ext, entry.name);

      fs.renameSync(entryPath, destpath);
    }
  });
};

const organizeFiles = (p) => {
  const entries = fs.readdirSync(p, { withFileTypes: true });
  const extensions = createExtensionSet(entries);

  createDirectories(extensions, p);
  updatePath(entries);
};

module.exports = { organizeFiles };
