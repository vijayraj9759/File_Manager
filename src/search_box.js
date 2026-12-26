const r = require("raylib");
const { calculateShape } = require("../geometry");

const createBlinker = (textField) => {
  const position = textField.getPos();
  const size = { width: 2, height: textField.getSize() };
  const color = r.WHITE;
  const blinkingDuration = 0.4;

  let visibility = true;
  let constant = false;
  let blinkingTimer = 0;

  return {
    draw: () => {
      if (constant || visibility)
        r.DrawRectangleRec({ ...position, ...size }, color);
    },
    updatePosition: (textField) => {
      const textSize = textField.getTextWidth();
      position.x = textField.getPos().x + textSize.x;
    },
    update: () => {
      blinkingTimer += r.GetFrameTime();

      if (blinkingTimer > blinkingDuration) {
        blinkingTimer = 0;
        visibility = !visibility;
      }
    },
    makeConstant: () => {
      constant = true;
      visibility = false;
    },
    makeBlinking: () => {
      constant = false;
      visibility = true;
    },
  };
};

const createTextField = (inputFieldPos, padding, font) => {
  const position = {
    x: inputFieldPos.x + padding.left,
    y: inputFieldPos.y + padding.up,
  };
  const style = font;
  const size = 30;
  const color = r.WHITE;

  const placeHolder = {
    message: "Enter the path...",
    color: { r: 109, g: 111, b: 113, a: 255 },
    style: "",
  };

  let message = "";

  const drawPlaceHolder = () => {
    r.DrawTextEx(
      style,
      placeHolder.message,
      position,
      size,
      1,
      placeHolder.color,
    );
  };

  return {
    getSize: () => size,
    getMessage: () => message,
    getPos: () => ({ ...position }),
    getTextWidth: () => r.MeasureTextEx(style, message, size, 1),

    updateMessage: (newMessage) => {
      message = newMessage;
    },

    add: (blinker) => {
      let character = r.GetCharPressed();

      while (character > 0) {
        blinker.makeConstant();

        message += String.fromCodePoint(character);
        character = r.GetCharPressed();

        blinker.makeBlinking();
      }
    },

    delete: (blinker) => {
      blinker.makeConstant();
      message = message.slice(0, -1);
      blinker.makeBlinking();
    },

    draw: () => {
      r.DrawTextEx(style, message, position, size, 1, color);
      if (message.length === 0) drawPlaceHolder();
    },
  };
};

const createSearchBox = (region, { font }) => {
  const margin = {
    leftRight: region.size.width * 0.04,
    top: region.size.height * 0.15,
    down: region.size.height * 0.4,
  };

  const { position, size } = calculateShape(region, margin);
  const color = { r: 51, g: 59, b: 72, a: 255 };
  const roundness = 10;
  const segments = 10;

  const pathStack = [];

  const textPadding = { left: size.width * 0.04, up: size.height * 0.3 };
  const textField = createTextField(position, textPadding, font);

  const blinker = createBlinker(textField);

  let isSearchBoxFocused = true;

  return {
    update: () => {
      blinker.update();

      if (!isSearchBoxFocused) return;

      textField.add(blinker);
      if (r.IsKeyPressed(r.KEY_BACKSPACE)) textField.delete(blinker);

      blinker.updatePosition(textField);
    },
    draw: () => {
      r.DrawRectangleRounded(
        { ...position, ...size },
        roundness,
        segments,
        color,
      );

      textField.draw();
      blinker.draw();
    },
    getPath: () => textField.getMessage(),
    updatePath: (path) => {
      textField.updateMessage(path);
    },
  };
};

module.exports = { createSearchBox };
