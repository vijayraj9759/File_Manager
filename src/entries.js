const r = require("raylib");
const { extractFiles } = require("./extract_files");
const { calculateShape } = require("../geometry");

const calculateTextPosition = (entry, text) => {
  const widthOfText = r.MeasureText(entry.name, text.size);

  return {
    x: entry.size.x + (entry.size.width - widthOfText) / 2,
    y: entry.size.y + (entry.size.height - text.size) / 2,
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

const getEntryObject = (entry, position, gap, entrySize) => {
  return {
    size: {
      x: position.x + gap / 2,
      y: position.y + gap / 2,
      width: entrySize.width - gap,
      height: entrySize.height - gap,
    },
    roundness: 0.2,
    segments: 3,
    name: entry.name,
    path: entry.path,
    color: { r: 46, g: 55, b: 68, a: 255 },
  };
};

const drawOutline = (size, color, roundness, segments) => {
  r.DrawRectangleRounded(size, roundness, segments, color);
};

const drawText = (entry, textConfig) => {
  const text = entry.name;
  const { textPosition } = entry;
  const { size, color, style } = textConfig;

  r.DrawTextEx(style, text, textPosition, size, 1, color);
};

const createEntries = (region, font) => {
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

  const updateEntries = () => {
    entries = extractedFiles.data.map((e, i) => {
      const position = calcEntryPos(i, entrySize, entriesBounds, entriesInRow);
      const entry = getEntryObject(e, position, gap, entrySize);
      entry.textPosition = calculateTextPosition(entry, textConfig);

      return entry;
    });
  };

  return {
    getRegionSize: () => ({ ...entriesBounds.position, ...entriesBounds.size }),
    update: (searchBox) => {
      const path = searchBox.getPath();
      extractedFiles = extractFiles(path);

      if (extractedFiles.valid) updateEntries();
    },
    draw: () => {
      entries.forEach((entry) => {
        drawOutline(entry.size, entry.color, entry.roundness, entry.segments);
        drawText(entry, textConfig);
      });
    },
  };
};

module.exports = {
  createEntries,
};
