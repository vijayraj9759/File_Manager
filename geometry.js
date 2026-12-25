const calculateShape = (region, margin) => {
  const size = {
    width: region.size.width - 2 * margin.leftRight,
    height: region.size.height - 2 * margin.topDown,
  };

  const position = {
    x: region.start.x + (region.size.width - size.width) / 2,
    y: region.start.y + (region.size.height - size.height) / 2,
  };

  return { position, size };
};

module.exports = {
  calculateShape,
};
