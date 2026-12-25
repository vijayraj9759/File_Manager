const r = require("raylib");
const { createSearchBox } = require("./src/search_box");
const { drawData, updateDataToShow, initData } = require("./src/dataToShow");
const { initblinkier, updateBlinker, drawBlinker } = require("./src/blinker");

const setup = () => {
  const WIDTH = 1500;
  const HEIGHT = 1000;
  const FPS = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "File Manager");
  r.SetTargetFPS(FPS);

  const font = r.LoadFont("./assests/fonts/Roboto-Bold.ttf");

  const screen = { width: WIDTH, height: HEIGHT };

  const searchBox = createSearchBox(screen, font);
  // const blinker = initblinkier(searchBox);
  // const dataToShow = initData(screen, font);

  return { searchBox };
};

const update = ({ searchBox }) => {
  searchBox.update();
  // updateSearchBox(searchBox);
  // updateDataToShow(dataToShow, searchBox, font);
};

const draw = ({ searchBox }) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  searchBox.draw();
  // drawSearchBox(world.searchBox);
  // drawBlinker(world.blinker);
  // drawData(world.dataToShow);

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
