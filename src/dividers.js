const r = require("raylib");

const createDividers = (regions) => {
  const { search, entries, utilities } = regions;

  const horizontal = {
    start: entries.start,
    end: search.end,
    color: r.WHITE,
    thick: 1,
  };

  const vertical = {
    start: utilities.start,
    end: entries.end,
    color: r.WHITE,
    thick: 1,
  };

  return { horizontal, vertical };
  // const searchBoxShape = searchBox.getShape();
  // const entryRegionShape = entries.getRegionSize();

  // const verticalGap = 40;
  // const horizontalGap = 20;

  // const horizontalY = searchBoxShape.y + searchBoxShape.height + horizontalGap;
  // const verticalX = entryRegionShape.x + entryRegionShape.width + verticalGap;

  // return {
  //   horizontal: {
  //     start: { x: 0, y: horizontalY },
  //     end: { x: screen.width, y: horizontalY },
  //     color: r.WHITE,
  //     thick: 1,
  //   },
  //   vertical: {
  //     start: { x: verticalX, y: horizontalY },
  //     end: { x: verticalX, y: screen.height },
  //     thick: 1,
  //     color: r.WHITE,
  //   },
  // };
};

const drawDivider = ({ start, end, color, thick }) => {
  r.DrawLineEx(start, end, thick, color);
};

const drawDividers = ({ horizontal, vertical }) => {
  drawDivider(horizontal);
  drawDivider(vertical);
};

module.exports = { drawDividers, createDividers };
