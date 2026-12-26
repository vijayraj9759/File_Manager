const r = require("raylib");
const { createEntries } = require("./src/entries");
const { createOrganizer } = require("./src/organizer");
const { createSearchBox } = require("./src/search_box");
const { initRegions, initAssests } = require("./src/config");
const { createDividers, drawDividers } = require("./src/dividers");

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

const handleMouseEvents = (searchBox, entries, organizer) => {
  const mousePos = r.GetMousePosition();
  const clickedEntry = entries.findCollidingEntry(mousePos);

  if (clickedEntry !== null) {
    searchBox.updatePath(clickedEntry.path);
    entries.update(searchBox);
  }

  organizer.handleClick(mousePos);
};

const update = ({ searchBox, entries, organizer }) => {
  searchBox.update();

  if (r.IsKeyPressed(r.KEY_ENTER)) entries.update(searchBox);

  if (organizer.getIsUserClicked())
    organizer.organizeEntries(searchBox, entries);

  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT))
    handleMouseEvents(searchBox, entries, organizer);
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
