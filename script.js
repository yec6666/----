const cards = document.querySelectorAll(".flip-card");
const loveButton = document.getElementById("loveButton");
const loveCount = document.getElementById("loveCount");
const toast = document.getElementById("toast");
const railStage = document.querySelector(".rail-stage");
const trainButton = document.getElementById("trainButton");
const journeyStatus = document.getElementById("journeyStatus");
const arrivalModal = document.getElementById("arrivalModal");
const arrivalClose = document.getElementById("arrivalClose");

let count = 0;
let toastTimer;
let trainStep = 0;

const trainStops = [0, 22, 45, 68, 84, 100];
const trainOffsets = [0, -22, -45, -68, -84, -100];
const journeyMessages = [
  "列车已在高铁站等候出发。",
  "列车启动啦，正在离开高铁站。",
  "一路平稳向前，离家更近一点。",
  "窗外的风景慢慢后退，家的方向越来越清楚。",
  "快到家啦，准备迎接爸妈。",
  "列车已到达终点站，欢迎回家。"
];

cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-flipped");
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("is-flipped");
    }
  });
});

loveButton.addEventListener("click", () => {
  count += 1;
  loveCount.textContent = count;

  loveButton.classList.remove("is-beating");
  void loveButton.offsetWidth;
  loveButton.classList.add("is-beating");

  toast.textContent = count === 1
    ? "爱心已送达，爸妈辛苦啦！"
    : `第 ${count} 颗爱心已送达，欢迎回家！`;

  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
});

trainButton.addEventListener("click", () => {
  if (trainStep < trainStops.length - 1) {
    trainStep += 1;
  }

  railStage.style.setProperty("--train-progress", `${trainStops[trainStep]}%`);
  railStage.style.setProperty("--train-offset", `${trainOffsets[trainStep]}%`);
  journeyStatus.textContent = journeyMessages[trainStep];

  if (trainStep === trainStops.length - 1) {
    trainButton.textContent = "已经平安到家";
    trainButton.disabled = true;
    window.setTimeout(showArrivalModal, 850);
  }
});

arrivalClose.addEventListener("click", hideArrivalModal);

arrivalModal.addEventListener("click", (event) => {
  if (event.target === arrivalModal) {
    hideArrivalModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && arrivalModal.classList.contains("is-visible")) {
    hideArrivalModal();
  }
});

function showArrivalModal() {
  arrivalModal.classList.add("is-visible");
  arrivalModal.setAttribute("aria-hidden", "false");
  arrivalClose.focus();
}

function hideArrivalModal() {
  arrivalModal.classList.remove("is-visible");
  arrivalModal.setAttribute("aria-hidden", "true");
  trainButton.focus();
}
