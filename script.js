let lastJoke = null;
let lastFetchTime = 0;

const bg1 = [
  "https://res.cloudinary.com/dk10vcfuz/image/upload/v1765281455/cow_eytvhc.jpg",
  "https://res.cloudinary.com/dk10vcfuz/image/upload/v1765281458/dog_mbmoa7.jpg",
  "https://res.cloudinary.com/dk10vcfuz/image/upload/v1765281650/image_zsu6pa.png",
  "https://res.cloudinary.com/dk10vcfuz/image/upload/v1765281441/camel_k1xtxc.jpg",
];

const type = document.querySelector(".my_h1");
const joke = document.querySelector(".joke");
const answer = document.querySelector(".answer");
const button = document.querySelector(".button");
const body = document.getElementById("body").style;
const box = document.getElementById("mother_boxx").style;

async function Joker() {
  const response = await fetch(
    "https://official-joke-api.appspot.com/random_joke",
  );
  const jokeObject = await response.json();

  type.textContent = `${jokeObject["type"].toUpperCase()}  ${jokeObject["id"]}`;
  joke.textContent = `JOKE: ${jokeObject["setup"].toUpperCase()}`;
  answer.textContent = `ANSWER: ${jokeObject.punchline.toUpperCase()}`;
}

window.onload = Joker();

const color = {
  0: "#FF595E",
  1: "#FFCA3A",
  2: "#8AC926",
  3: "#1982C4",
  4: "#6A4C93",
  5: "#FFFFFF",
  6: "#FF6B6B",
  7: "#4ECDC4",
  8: "#FFD166",
  9: "#1A535C",
  10: "#F7FFF7",
  11: "#9B5DE5",
};
let num = 0;
let num2 = 0;

button.onclick = function () {
  Joker();

  if (num > 11) {
    num = 0;
  } else if ((num2 >= 0) & (num2 <= 3)) {
    body.backgroundImage = `url(${bg1[num2]})`;
    num2++;
    if (num2 > 3) {
      num2 = 0;
    }
  }

  type.style.color = "black";
  joke.style.color = "black";
  answer.style.color = "black";

  while (num == 11 || num == 9 || num == 4 || num == 3) {
    type.style.color = "white";
    joke.style.color = "white";
    answer.style.color = "white";
    break;
  }
  box.backgroundColor = color[num];
  num++;
};
