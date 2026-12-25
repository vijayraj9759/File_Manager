const r = require("raylib");

const createOrganizer = (screen, utilitiesRegion) => {
  const size = { width: 100, height: 100 };
  const position = {
    x: screen.width - size.width - 10,
    y: "",
  };
  const color = {};
  const png = "";

  let isUserClicked = false;

  return {
    detectClick: () => {},
    organizerEntries: () => {},
    draw: () => {},
  };
};

module.exports = { createOrganizer };
