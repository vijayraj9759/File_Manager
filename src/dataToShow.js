const r = require("raylib");
const { extractFiles } = require("./extract_files");

const initData = ({ width, height }, font) => {
  const area = {
    position: {
      x: width * 0.05,
      y: height * 0.2,
    },
    size: {
      width: width * 0.8,
      height: height * 0.7,
    },
  };

  const sizeOfEachEntry = { width: width * 0.2, height: height * 0.1 };
  const text = {
    size: 15,
    color: r.WHITE,
    font,
  };
  return {
    area,
    sizeOfEachEntry,
    data: {},
    entries: {},
    gap: 10,
    text,
  };
};

const drawOutline = (size, color) => {
  r.DrawRectangleRec(size, color);
};

const drawText = (entry, textConfig) => {
  const textToDisplay = entry.name;
  const { textPosition } = entry;
  const { size, color, font } = textConfig;

  r.DrawTextEx(font, textToDisplay, textPosition, size, 1, color);
};

const drawData = (dataToShow) => {
  const { entries, text } = dataToShow;

  entries.forEach((entry) => {
    drawOutline(entry.size, entry.color);
    drawText(entry, text);
  });
};

const calculatePosition = (index, size, totalArea, entriesInRow) => {
  const row = index % entriesInRow;
  const col = Math.floor((index * size.width) / totalArea.size.width);

  const positionInArea = r.Vector2Multiply(
    { x: row, y: col },
    { x: size.width, y: size.height },
  );

  const positionInWindow = r.Vector2Add(positionInArea, totalArea.position);

  return positionInWindow;
};

const calculateTextPosition = (entry, text) => {
  const widthOfText = r.MeasureText(entry.name, text.size);

  return {
    x: entry.size.x + (entry.size.width - widthOfText) / 2,
    y: entry.size.y + (entry.size.height - text.size) / 2,
  };
};

const createEntries = (dataToShow) => {
  const { data, area, sizeOfEachEntry, gap, text } = dataToShow;
  const sizeofRow = area.size.width;
  const entries = [];

  const entriesInRow = Math.floor(sizeofRow / sizeOfEachEntry.width);

  for (let i = 0; i < data.length; i++) {
    const position = calculatePosition(i, sizeOfEachEntry, area, entriesInRow);
    const entry = {
      size: {
        x: position.x + gap / 2,
        y: position.y + gap / 2,
        width: sizeOfEachEntry.width - gap,
        height: sizeOfEachEntry.height - gap,
      },
      name: data[i].name,
      path: data[i].path,
      color: { r: 46, g: 55, b: 68, a: 255 },
    };

    entry.textPosition = calculateTextPosition(entry, text);
    entries.push(entry);
  }

  return entries;
};

const updateDataToShow = (dataToShow, searchBox) => {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    const path = searchBox.text.input.message;
    const extractedFiles = extractFiles(path);

    dataToShow.data = extractedFiles.data;
  }

  dataToShow.entries = createEntries(dataToShow);
};

module.exports = {
  drawData,
  updateDataToShow,
  initData,
};
