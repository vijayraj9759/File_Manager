const r = require("raylib");

const initSearchBox = ({ width, height }) => {
  const inputArea = {
    size: {
      x: width * 0.05,
      y: height * 0.05,
      width: width * 0.9,
      height: height * 0.1,
    },
    color: { r: 51, g: 59, b: 72, a: 255 },
  };

  return {
    inputArea,
    text: {
      position: {
        x: inputArea.size.x + inputArea.size.width * 0.04,
        y: inputArea.size.y + inputArea.size.height * 0.3,
      },
      color: r.WHITE,
      size: 30,
      message: "helelo",
      placeHolder: {
        shouldShow: true,
        message: "Enter the path....",
        color: { r: 109, g: 111, b: 113, a: 255 },
      },
    },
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

  return { screen, searchBox };
};

const update = () => {};

const drawInput = (input, position, size) => {
  r.DrawText(input.message, position.x, position.y, size, input.color);
};

const drawSearchBox = (searchBox) => {
  const { size, color } = searchBox.inputArea;
  const {
    placeHolder,
    position: textPosition,
    size: textSize,
  } = searchBox.text;

  const messageToDisplay = {
    message: searchBox.text.message,
    color: searchBox.text.color,
  };

  if (searchBox.text.placeHolder.shouldShow) {
    messageToDisplay.message = placeHolder.message;
    messageToDisplay.color = placeHolder.color;
  }

  r.DrawRectangleRec(size, color);
  drawInput(messageToDisplay, textPosition, textSize);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 33, g: 38, b: 48, a: 255 });

  drawSearchBox(world.searchBox);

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
