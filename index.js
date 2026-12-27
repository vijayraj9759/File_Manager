const r = require("raylib");
const { createEntries } = require("./src/entries");
const { createOrganizer } = require("./src/organizer");
const { createSearchBox } = require("./src/search_box");
const { initRegions, initAssests } = require("./src/config");
const { createDividers, drawDividers } = require("./src/dividers");
const { createPreviousButton, createNavigation, createNextButton } = require("./src/navigation");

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
  const previousButton = createPreviousButton(regions.search, assets);
  const nextButton = createNextButton(regions.search, assets);
  const pathNavigation = createNavigation();

  return {
    searchBox,
    entries,
    dividers,
    organizer,
    pathNavigation,
    previousButton,
    nextButton,
  };
};

const handleMouseEvents = (world) => {
  const { searchBox, entries, organizer, pathNavigation, previousButton, nextButton } = world;
  const mousePos = r.GetMousePosition();

  const clickedEntry = entries.findCollidingEntry(mousePos);
  if (clickedEntry !== null) {
    searchBox.updatePath(clickedEntry.path);
    entries.update(searchBox, pathNavigation);
  }

  organizer.handleClick(mousePos);
  nextButton.handleClick(mousePos, pathNavigation, searchBox, entries);
  previousButton.handleClick(mousePos, pathNavigation, searchBox, entries);
};

const update = (world) => {
  const { searchBox, entries, organizer, pathNavigation } = world;

  searchBox.update();

  if (r.IsKeyPressed(r.KEY_ENTER)) entries.update(searchBox, pathNavigation);

  if (organizer.getIsUserClicked())
    organizer.organizeEntries(searchBox, entries, pathNavigation);

  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) handleMouseEvents(world);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  const { searchBox, entries, dividers, organizer, previousButton, nextButton } = world;

  searchBox.draw();
  entries.draw();
  organizer.draw();
  previousButton.draw();
  nextButton.draw();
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
