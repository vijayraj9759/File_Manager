const { calculateShape } = require("../geometry");
const r = require("raylib");

const createBackButton = (region, assets) => {
  const margin = {
    left: region.size.width * 0.05,
    right: region.size.width * 0.92,
    top: region.size.height * 0.7,
    down: region.size.height * 0.1,
  };

  const { position, size } = calculateShape(region, margin);
  const png = "";

  return {
    handleClick: (mousePos) => {},
    draw: () => {
      r.DrawRectangleRec({ ...position, ...size }, r.YELLOW);
    },
  };
};

module.exports = { createBackButton };
