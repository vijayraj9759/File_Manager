const r = require("raylib");
const { calculateShape } = require("../geometry");
const { extractFiles } = require("../utilities/extract_files");

const isDir = (entry) => entry.type === "directory";
const isFile = (entry) => entry.type === "file";

const calculateTextPosition = (entry, text) => {
  const widthOfText = r.MeasureText(entry.displayName, text.size);

  return {
    x: entry.size.x + (entry.size.width - widthOfText) / 2,
    y: entry.size.y + entry.size.height * 0.85,
  };
};

const calcEntryPos = (index, entrySize, entriesRegion, entriesInRow) => {
  const row = index % entriesInRow;
  const col = Math.floor((index * entrySize.width) / entriesRegion.size.width);

  const positionInRegion = r.Vector2Multiply(
    { x: row, y: col },
    { x: entrySize.width, y: entrySize.height },
  );

  return r.Vector2Add(positionInRegion, entriesRegion.position);
};

const trucName = (name, totalLen) => {
  return name.slice(0, totalLen - 9) + "..." + name.slice(-4);
};

const assignPng = (entry, assets) => {
  if (isDir(entry)) return assets.folder;
  if (isFile(entry)) return assets.file;

  return assets.default;
};

const getEntryObject = (entry, position, gap, entrySize, assets) => {
  const nameLen = 15;

  const displayName =
    entry.name.length < nameLen ? entry.name : trucName(entry.name, nameLen);

  return {
    size: {
      x: position.x + gap / 2,
      y: position.y + gap / 2,
      width: entrySize.width - gap,
      height: entrySize.height - gap,
    },
    name: entry.name,
    displayName,
    type: entry.type,
    path: entry.path,
    hidden: entry.name.startsWith(".") ? true : false,
    png: assignPng(entry, assets),
    color: { r: 46, g: 55, b: 68, a: 255 },
    roundness: 0.2,
    segments: 3,
  };
};

const drawPng = (entry) => {
  const dest = {
    x: entry.size.x,
    y: entry.size.y,
    width: entry.size.width,
    height: entry.size.height * 0.85,
  };
  const texture = entry.png;
  const origin = { x: 0, y: 0 };
  const src = { x: 0, y: 0, width: texture.width, height: texture.height };

  r.DrawTexturePro(texture, src, dest, origin, 0, r.WHITE);
};

const drawText = (entry, textConfig) => {
  const text = entry.displayName;
  const { textPosition } = entry;
  const { size, color, style } = textConfig;

  r.DrawTextEx(style, text, textPosition, size, 1, color);
};

const markHidden = (entry) => {
  const hidden = entry.name.startsWith(".") ? true : false;
  return { ...entry, hidden };
};

const createEntries = (region, { font, entries: assets }) => {
  const margin = {
    leftRight: region.size.width * 0.05,
    topDown: region.size.height * 0.02,
  };

  const entriesBounds = calculateShape(region, margin);
  const entrySize = {
    width: entriesBounds.size.width * 0.1,
    height: entriesBounds.size.height * 0.2,
  };
  const entriesInRow = Math.floor(entriesBounds.size.width / entrySize.width);
  const gap = 10;

  const textConfig = { size: 15, color: r.WHITE, style: font };

  let extractedFiles = [];
  let entries = [];
  let entriesToShow = [];

  const updateEntries = () => {
    entries = extractedFiles.data.map(markHidden);
    const visibleEntries = entries.filter((e) => !e.hidden);

    entriesToShow = visibleEntries.map((e, i) => {
      const position = calcEntryPos(i, entrySize, entriesBounds, entriesInRow);
      const entry = getEntryObject(e, position, gap, entrySize, assets);
      entry.textPosition = calculateTextPosition(entry, textConfig);

      return entry;
    });
  };

  return {
    findCollidingEntry: (mousePos) => {
      for (const entry of entriesToShow) {
        if (r.CheckCollisionPointRec(mousePos, entry.size) && isDir(entry))
          return entry;
      }

      return null;
    },
    update: (searchBox, pathNavigation) => {
      const path = searchBox.getPath();
      extractedFiles = extractFiles(path);

      if (extractedFiles.valid) {
        pathNavigation.add(path);
        updateEntries();
      }
    },
    draw: () => {
      entriesToShow.forEach((entry) => {
        drawText(entry, textConfig);
        drawPng(entry);
      });
    },
  };
};

module.exports = {
  createEntries,
};
