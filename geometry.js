const r = require("raylib");

const centerRectangle = (outer, inner) => {
  return {
    x: (outer.width - inner.width) / 2,
    y: (outer.height - inner.height) / 2,
  };
};

const calculateShape = (region, margin) => {
  const size = {
    width: region.size.width - 2 * margin.leftRight,
    height: region.size.height - 2 * margin.topDown,
  };

  const position = r.Vector2Add(
    region.start,
    centerRectangle(region.size, size),
  );

  return { position, size };
};

module.exports = {
  calculateShape,
  centerRectangle,
};
