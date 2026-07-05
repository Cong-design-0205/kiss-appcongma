const kissButton = document.getElementById("kissButton");
const message = document.getElementById("message");
const kissCount = document.getElementById("kissCount");
const success = document.getElementById("success");

let timer;
let isHolding = false;
let count = localStorage.getItem("kissCount") || 0;

kissCount.textContent = count;

const messages = [
  "亲亲成功 💋",
  "这是今天给你的第一个吻",
  "不许躲，我还要亲一下",
  "你已经被我偷偷喜欢了",
  "这个吻只属于你",
  "今天也想抱抱你",
  "靠近一点，再近一点"
];

kissButton.addEventListener("mousedown", startKiss);
kissButton.addEventListener("mouseup", cancelKiss);

kissButton.addEventListener("touchstart", startKiss);
kissButton.addEventListener("touchend", cancelKiss);

function startKiss(event) {
  event.preventDefault();

  if (isHolding) return;
  isHolding = true;

  message.textContent = "正在靠近你...请按住不要松开";
  success.style.display = "none";

  timer = setTimeout(() => {
    count++;
    kissCount.textContent = count;
    localStorage.setItem("kissCount", count);

    const randomIndex = Math.floor(Math.random() * messages.length);
    message.textContent = messages[randomIndex];

    success.style.display = "block";
    createHearts();

    isHolding = false;
  }, 5000);
}

function cancelKiss() {
  clearTimeout(timer);

  if (isHolding) {
    message.textContent = "你松开太快啦，再亲一次";
  }

  isHolding = false;
}

function createHearts() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("div");
    heart.textContent = "💗";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "80vh";
    heart.style.fontSize = Math.random() * 18 + 18 + "px";
    heart.style.animation = "floatUp 2.5s ease-out forwards";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 2500);
  }
}