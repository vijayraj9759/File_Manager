const r = require("raylib");
const {
  initSearchBox,
  drawSearchBox,
  updateSearchBox,
} = require("./src/search_box");
const { initblinkier, updateBlinker, drawBlinker } = require("./src/blinker");

const setup = () => {
  const WIDTH = 800;
  const HEIGHT = 800;
  const FPS = 50;

  r.InitWindow(WIDTH, HEIGHT, "File Manager");
  r.SetTargetFPS(FPS);

  const screen = {
    width: WIDTH,
    height: HEIGHT,
  };

  const searchBox = initSearchBox(screen);
  const blinker = initblinkier(searchBox);

  return { screen, searchBox, blinker };
};

const update = ({ searchBox, blinker }) => {
  updateSearchBox(searchBox);
  updateBlinker(blinker, searchBox);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  drawSearchBox(world.searchBox);
  drawBlinker(world.blinker);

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
