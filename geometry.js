const r = require("raylib");

const centerRectangle = (outer, inner) => {
  return {
    x: (outer.width - inner.width) / 2,
    y: (outer.height - inner.height) / 2,
  };
};

const calculateLeftRightMargin = (margin) => {
  return (2 * margin.leftRight || 0) + (margin.left || 0) + (margin.right || 0);
};

const calculateTopDownMargin = (margin) => {
  return (2 * margin.topDown || 0) + (margin.top || 0) + (margin.down || 0);
};

const calculateShape = (region, margin) => {
  const size = {
    width: region.size.width - calculateLeftRightMargin(margin),
    height: region.size.height - calculateTopDownMargin(margin),
  };

  const posInRegion = {
    x: margin.left || margin.leftRight,
    y: margin.top || margin.topDown,
  };

  const position = r.Vector2Add(region.start, posInRegion);

  return { position, size };
};

module.exports = {
  calculateShape,
  centerRectangle,
};
