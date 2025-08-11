import { CountUp } from "countup.js";
import data from "./data.json";
import iconReaction from "url:./assets/images/icon-reaction.svg";
import iconMemory from "url:./assets/images/icon-memory.svg";
import iconVerbal from "url:./assets/images/icon-verbal.svg";
import iconVisual from "url:./assets/images/icon-visual.svg";

const categoryEl = document.querySelectorAll(".category");

const scoreEl = document.querySelectorAll(".score");

const iconEl = document.querySelectorAll(".icon");

const overAllScoreEl = document.querySelector(".overall-score");

const iconsURL = [iconReaction, iconMemory, iconVerbal, iconVisual];

const countUpOptions = { duration: 2 };

const overAllScoreCountUp = new CountUp(
  overAllScoreEl,
  overAllScoreEl.textContent,
  countUpOptions
);

overAllScoreCountUp.start();

const renderCategoryLabel = function (categories) {
  categoryEl.forEach(function (el, i) {
    el.textContent = `${categories[i]}`;
  });
};

const renderScores = function (scores) {
  console.log(scores);
  scoreEl.forEach(function (el, i) {
    el.textContent = `${scores[i]}`;
    new CountUp(el, el.textContent, countUpOptions).start();
  });
};

const renderIcons = function (urls) {
  iconEl.forEach(function (el, i) {
    el.src = `${urls[i]}`;
  });
};

const consumeData = function () {
  const categories = data.map((obj) => obj.category);
  const scores = data.map((obj) => obj.score);
  renderCategoryLabel(categories);
  renderScores(scores);
  renderIcons(iconsURL);
};

consumeData();
