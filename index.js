const r = require("raylib");
const { createEntries } = require("./src/entries");
const { createOrganizer } = require("./src/organizer");
const { createSearchBox } = require("./src/search_box");
const { initRegions, initAssests } = require("./src/config");
const { createDividers, drawDividers } = require("./src/dividers");
const { createBackButton } = require("./src/navigation");

const createStack = () => {
  const arr = [];

  return {
    isEmpty: () => arr.length <= 1,
    push: (path) => {
      if (arr.at(-1) !== path) arr.push(path);
    },
    pop: () => {
      if (arr.length > 0) return arr.pop();
    },
    top: () => (arr.length > 0 ? arr.at(-1) : ""),
  };
};

const setup = () => {
  const WIDTH = 1500;
  const HEIGHT = 1000;
  const FPS = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "File Manager");
  r.SetTargetFPS(FPS);

  const assets = initAssests();

  const screen = { width: WIDTH, height: HEIGHT };
  const regions = initRegions(screen);
  const dividers = createDividers(regions);

  const searchBox = createSearchBox(regions.search, assets);
  const entries = createEntries(regions.entries, assets);
  const organizer = createOrganizer(regions.utilities, assets);
  const backButton = createBackButton(regions.search, assets);
  const pathStack = createStack();

  return { searchBox, entries, dividers, organizer, pathStack, backButton };
};

const handleMouseEvents = (
  searchBox,
  entries,
  organizer,
  pathStack,
  backButton,
) => {
  const mousePos = r.GetMousePosition();
  const clickedEntry = entries.findCollidingEntry(mousePos);

  if (clickedEntry !== null) {
    searchBox.updatePath(clickedEntry.path);
    entries.update(searchBox, pathStack);
  }

  organizer.handleClick(mousePos);
  backButton.handleClick(mousePos, pathStack, searchBox, entries);
};

const update = ({ searchBox, entries, organizer, pathStack, backButton }) => {
  searchBox.update();

  if (r.IsKeyPressed(r.KEY_ENTER)) entries.update(searchBox, pathStack);

  if (organizer.getIsUserClicked())
    organizer.organizeEntries(searchBox, entries, pathStack);

  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT))
    handleMouseEvents(searchBox, entries, organizer, pathStack, backButton);
};

const draw = ({ searchBox, entries, dividers, organizer, backButton }) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  searchBox.draw();
  entries.draw();
  organizer.draw();
  backButton.draw();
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
