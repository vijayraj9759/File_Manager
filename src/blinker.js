const r = require("raylib");

const initblinkier = (searchBox) => {
  const { text } = searchBox;

  return {
    visibility: false,
    shouldBlink: false,
    size: {
      x: text.position.x,
      y: text.position.y,
      width: 2,
      height: text.size,
    },
    color: r.WHITE,
  };
};

const updateBlinker = (blinker, searchBox) => {
  const { text } = searchBox;

  if (searchBox.isInputAreaActive) blinker.visibility = true;

  const widthOfText = r.MeasureTextEx(
    text.font,
    text.input.message,
    text.size,
    1,
  );

  blinker.size.x = text.position.x + widthOfText.x;
};

const drawBlinker = (blinker) => {
  if (blinker.visibility) r.DrawRectangleRec(blinker.size, blinker.color);
};

module.exports = {
  initblinkier,
  updateBlinker,
  drawBlinker,
};
