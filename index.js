const r = require("raylib");
const { createSearchBox } = require("./src/search_box");
const { createEntries } = require("./src/entries");
const { createDividers, drawDividers } = require("./src/dividers");

const setup = () => {
  const WIDTH = 1500;
  const HEIGHT = 1000;
  const FPS = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "File Manager");
  r.SetTargetFPS(FPS);

  const font = r.LoadFont("./assets/fonts/Roboto-Bold.ttf");

  const screen = { width: WIDTH, height: HEIGHT };

  const searchBox = createSearchBox(screen, font);
  const entries = createEntries(screen, font);
  const dividers = createDividers(screen, searchBox, entries);

  return { searchBox, entries, dividers };
};

const update = ({ searchBox, entries }) => {
  searchBox.update();

  if (r.IsKeyPressed(r.KEY_ENTER)) entries.update(searchBox);
};

const draw = ({ searchBox, entries, dividers }) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  searchBox.draw();
  entries.draw();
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
