const r = require("raylib");

const initSearchBox = ({ width, height }, font) => {
  const inputArea = {
    size: {
      x: width * 0.05,
      y: height * 0.05,
      width: width * 0.9,
      height: height * 0.08,
    },
    color: { r: 51, g: 59, b: 72, a: 255 },
  };

  return {
    inputArea,
    isInputAreaActive: true,
    text: {
      position: {
        x: inputArea.size.x + inputArea.size.width * 0.04,
        y: inputArea.size.y + inputArea.size.height * 0.3,
      },
      size: 20,
      isInputEmpty: true,
      input: {
        color: r.WHITE,
        message: "",
      },
      placeHolder: {
        message: "Enter the path....",
        color: { r: 109, g: 111, b: 113, a: 255 },
      },
      font,
    },
  };
};

const drawInput = (input, position, size, font) => {
  r.DrawTextEx(font, input.message, position, size, 1, input.color);
};

const drawInputArea = ({ size, color }) => {
  r.DrawRectangleRec(size, color);
};

const drawSearchBox = (searchBox) => {
  const { inputArea, text } = searchBox;
  const messageToDisplay = text.isInputEmpty ? text.placeHolder : text.input;

  drawInputArea(inputArea);
  drawInput(messageToDisplay, text.position, text.size, text.font);
};

const addText = (text) => {
  let character = r.GetCharPressed();

  while (character > 0) {
    if (text.isInputEmpty) text.isInputEmpty = false;
    text.input.message += String.fromCodePoint(character);

    character = r.GetCharPressed();
  }
};

const deleteText = (text) => {
  text.input.message = [...text.input.message].slice(0, -1).join("");
  if (text.input.message.length === 0) text.isInputEmpty = true;
};

const updateSearchBox = (searchBox) => {
  const { text } = searchBox;
  addText(text);

  if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
    deleteText(text);
  }
};

module.exports = {
  initSearchBox,
  drawSearchBox,
  updateSearchBox,
};
