const r = require("raylib");
const { organizeFiles } = require("../utilities/organize_files");

const createOrganizer = (region, { utilities }) => {
  const size = {
    width: region.size.width * 0.9,
    height: region.size.height * 0.12,
  };

  const position = {
    x: region.start.x + (region.size.width - size.width) / 2,
    y: region.start.y + region.size.height * 0.03,
  };

  const color = r.WHITE;
  const png = utilities.organizer;

  let isUserClicked = false;

  return {
    getIsUserClicked: () => isUserClicked,

    handleClick: (mousePos) => {
      isUserClicked = r.CheckCollisionPointRec(mousePos, {
        ...size,
        ...position,
      });
    },

    organizeEntries: (searchBox, entries, pathNavigation) => {
      organizeFiles(searchBox.getPath());

      entries.update(searchBox, pathNavigation);
      isUserClicked = false;
    },

    draw: () => {
      const src = { x: 0, y: 0, width: png.width, height: png.height };
      const dest = { ...position, ...size };

      r.DrawTexturePro(png, src, dest, { x: 0, y: 0 }, 0, color);
    },
  };
};

module.exports = { createOrganizer };
