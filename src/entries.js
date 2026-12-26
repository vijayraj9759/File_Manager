const r = require("raylib");
const { calculateShape } = require("../geometry");
const { extractFiles } = require("../utilities/extract_files");

const calculateTextPosition = (entry, text) => {
  const widthOfText = r.MeasureText(entry.displayName, text.size);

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

const trucName = (name, totalLen) => {
  const ext = name.split(".").at(-1);
  return name.slice(0, totalLen - ext.length - 3) + "..." + ext;
};

const getEntryObject = (entry, position, gap, entrySize) => {
  return {
    size: {
      x: position.x + gap / 2,
      y: position.y + gap / 2,
      width: entrySize.width - gap,
      height: entrySize.height - gap,
    },
    hidden: entry.name.startsWith(".") ? true : false,
    roundness: 0.2,
    segments: 3,
    name: entry.name,
    displayName: entry.name.length < 15 ? entry.name : trucName(entry.name, 15),
    path: entry.path,
    color: { r: 46, g: 55, b: 68, a: 255 },
  };
};

const drawOutline = (size, color, roundness, segments) => {
  r.DrawRectangleRounded(size, roundness, segments, color);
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

const createEntries = (region, font) => {
  const margin = {
    leftRight: region.size.width * 0.05,
    topDown: region.size.height * 0.02,
  };

  const entriesBounds = calculateShape(region, margin);
  const entrySize = {
    width: entriesBounds.size.width * 0.2,
    height: entriesBounds.size.height * 0.1,
  };
  const entriesInRow = Math.floor(entriesBounds.size.width / entrySize.width);
  const gap = 10;

  const textConfig = { size: 15, color: r.WHITE, style: font };

  let extractedFiles = [];
  let entries = [];
  let entriesToShow = [];

  const updateEntries = () => {
    entries = extractedFiles.data.map(markHidden);

    entriesToShow = entries
      .filter((e) => !e.hidden)
      .map((e, i) => {
        const position = calcEntryPos(
          i,
          entrySize,
          entriesBounds,
          entriesInRow,
        );
        const entry = getEntryObject(e, position, gap, entrySize);
        entry.textPosition = calculateTextPosition(entry, textConfig);

        return entry;
      });
  };

  return {
    update: (searchBox) => {
      const path = searchBox.getPath();
      extractedFiles = extractFiles(path);

      if (extractedFiles.valid) updateEntries();
    },
    draw: () => {
      entriesToShow.forEach((entry) => {
        drawOutline(entry.size, entry.color, entry.roundness, entry.segments);
        drawText(entry, textConfig);
      });
    },
  };
};

module.exports = {
  createEntries,
};
