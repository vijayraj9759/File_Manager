const r = require("raylib");

const createOrganizer = (region) => {
  const size = {
    width: region.size.width * 0.6,
    height: region.size.height * 0.1,
  };

  const position = {
    x: region.start.x + (region.size.width - size.width) / 2,
    y: region.start.y + region.size.height * 0.03,
  };

  const color = r.WHITE;
  const png = "";

  let isUserClicked = false;

  return {
    getIsUserClicked: () => isUserClicked,
    detectsClick: () => {
      if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        isUserClicked = r.CheckCollisionPointRec(r.GetMousePosition(), {
          ...size,
          ...position,
        });
      }
    },
    organizeEntries: (searchBox) => {},
    draw: () => {
      r.DrawRectangleRec({ ...position, ...size }, color);
    },
  };
};

module.exports = { createOrganizer };
