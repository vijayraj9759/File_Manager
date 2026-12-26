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
};

const drawDivider = ({ start, end, color, thick }) => {
  r.DrawLineEx(start, end, thick, color);
};

const drawDividers = ({ horizontal, vertical }) => {
  drawDivider(horizontal);
  drawDivider(vertical);
};

module.exports = { drawDividers, createDividers };
