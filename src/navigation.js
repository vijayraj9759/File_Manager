const { calculateShape } = require("../geometry");
const r = require("raylib");

const createPreviousButton = (region, { navigation: navigationAssets }) => {
  const margin = {
    left: region.size.width * 0.05,
    right: region.size.width * 0.92,
    top: region.size.height * 0.69,
    down: region.size.height * 0.05,
  };

  const { position, size } = calculateShape(region, margin);
  const png = navigationAssets.back;

  return {
    handleClick: (mousePos, pathNavigation, searchBox, entries) => {
      if (r.CheckCollisionPointRec(mousePos, { ...size, ...position })) {
        if (!pathNavigation.isPrevEnable()) return;

        const newPath = pathNavigation.prev();

        searchBox.updatePath(newPath);
        entries.update(searchBox, pathNavigation);
      }
    },
    draw: () => {
      const src = { x: 0, y: 0, width: png.width, height: png.height };
      const dest = { ...position, ...size };
      const origin = { x: 0, y: 0 };

      r.DrawTexturePro(png, src, dest, origin, 0, r.WHITE);
    },
  };
};

const createNextButton = (region, { navigation: navigationAssets }) => {
  const margin = {
    left: region.size.width * 0.1,
    right: region.size.width * 0.868,
    top: region.size.height * 0.69,
    down: region.size.height * 0.04,
  };

  const { position, size } = calculateShape(region, margin);
  const png = navigationAssets.next;

  return {
    handleClick: (mousePos, pathNavigation, searchBox, entries) => {
      if (r.CheckCollisionPointRec(mousePos, { ...size, ...position })) {
        if (!pathNavigation.isNextEnable()) return;

        const newPath = pathNavigation.next();

        searchBox.updatePath(newPath);
        entries.update(searchBox, pathNavigation);
      }
    },
    draw: () => {
      const src = { x: 0, y: 0, width: png.width, height: png.height };
      const dest = { ...position, ...size };
      const origin = { x: 0, y: 0 };

      r.DrawTexturePro(png, src, dest, origin, 0, r.WHITE);
    },
  };
};

const createNavigation = () => {
  const arr = [];
  let pointer = -1;

  return {
    isPrevEnable: () => pointer > 0,
    isNextEnable: () => pointer < arr.length - 1,
    next: () => arr[++pointer],
    prev: () => arr[--pointer],
    add: (element) => {
      if (element === arr[pointer]) return;

      if (pointer === arr.length - 1) arr.push(element);
      else arr.splice(pointer + 1, arr.length, element);

      pointer++;
    },
  };
};

module.exports = { createPreviousButton, createNavigation, createNextButton };
