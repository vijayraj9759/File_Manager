const { calculateShape } = require("../geometry");
const r = require("raylib");

const createBackButton = (region, { navigation: navigationAssets }) => {
  const margin = {
    left: region.size.width * 0.05,
    right: region.size.width * 0.92,
    top: region.size.height * 0.7,
    down: region.size.height * 0.05,
  };

  const { position, size } = calculateShape(region, margin);
  const png = navigationAssets.back;

  return {
    handleClick: (mousePos, pathStack, searchBox, entries) => {
      if (r.CheckCollisionPointRec(mousePos, { ...size, ...position })) {
        if (pathStack.isEmpty()) return;

        pathStack.pop();
        const newPath = pathStack.top();

        searchBox.updatePath(newPath);
        entries.update(searchBox, pathStack);
      }
    },
    draw: () => {
      const src = { x: 0, y: 0, width: png.width, height: png.height };
      const dest = { ...position, ...size };
      const origin = { x: 0, y: 0 };

      r.DrawTexturePro(png, src, dest, origin, 0, r.YELLOW);
    },
  };
};

module.exports = { createBackButton };
