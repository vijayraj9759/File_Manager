const r = require("raylib");

const initSearchBox = ({ width, height }) => {
  return {
    size: {
      x: width * 0.05,
      y: height * 0.05,
      width: width * 0.9,
      height: height * 0.1,
    },
    color: { r: 51, g: 59, b: 72, a: 255 },
  };
};

const initPath = (searchBox) => {
  const { size: searchBoxPosition } = searchBox;
  return {
    position: {
      x: searchBoxPosition.x + searchBoxPosition.width * 0.04,
      y: searchBoxPosition.y + searchBoxPosition.height * 0.3,
    },
    color: r.WHITE,
    size: 30,
    input: "Hello",
  };
};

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
  const path = initPath(searchBox);

  return { screen, searchBox, path };
};

const update = () => {};

const drawSearchBox = ({ size, color }) => {
  r.DrawRectangleRec(size, color);
};

const drawPath = (path) => {
  const { position, size, color } = path;

  r.DrawText(path.input, position.x, position.y, size, color);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  drawSearchBox(world.searchBox);
  drawPath(world.path);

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
