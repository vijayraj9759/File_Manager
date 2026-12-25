const initRegions = (screen) => {
  const search = {
    start: { x: 0, y: 0 },
    end: { x: screen.width, y: screen.height * 0.15 },
  };
  search.size = {
    width: search.end.x - search.start.x,
    height: search.end.y - search.start.y,
  };

  const entries = {
    start: { x: 0, y: screen.height * 0.15 },
    end: { x: screen.width * 0.9, y: screen.height },
  };
  entries.size = {
    width: entries.end.x - entries.start.x,
    height: entries.end.y - entries.start.y,
  };

  const utilities = {
    start: { x: screen.width * 0.9, y: screen.height * 0.15 },
    end: { x: screen.width, y: screen.height },
  };
  utilities.size = {
    width: utilities.end.x - utilities.start.x,
    height: utilities.end.y - utilities.start.y,
  };

  return { search, entries, utilities };
};

module.exports = { initRegions };
