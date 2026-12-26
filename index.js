const r = require("raylib");
const { initRegions, initAssests } = require("./src/config");
const { createEntries } = require("./src/entries");
const { createSearchBox } = require("./src/search_box");
const { createDividers, drawDividers } = require("./src/dividers");
const { createOrganizer } = require("./src/organizer");

const setup = () => {
  const WIDTH = 1500;
  const HEIGHT = 1000;
  const FPS = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "File Manager");
  r.SetTargetFPS(FPS);

  const assests = initAssests();

  const screen = { width: WIDTH, height: HEIGHT };
  const regions = initRegions(screen);
  const dividers = createDividers(regions);

  const searchBox = createSearchBox(regions.search, assests);
  const entries = createEntries(regions.entries, assests);
  const organizer = createOrganizer(regions.utilities, assests);

  return { searchBox, entries, dividers, organizer };
};

const update = ({ searchBox, entries, organizer }) => {
  searchBox.update();
  organizer.detectsClick();

  if (r.IsKeyPressed(r.KEY_ENTER)) entries.update(searchBox);

  if (organizer.getIsUserClicked())
    organizer.organizeEntries(searchBox, entries);
};

const draw = ({ searchBox, entries, dividers, organizer }) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  searchBox.draw();
  entries.draw();
  organizer.draw();
  drawDividers(dividers);

  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  setup,
  update,
  draw,
  running,
  teardown,
};
