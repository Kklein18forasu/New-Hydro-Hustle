const scoreEl = document.getElementById("score");
    const timeEl = document.getElementById("time");
    const hitsLeftEl = document.getElementById("hitsLeft");
    const waterBar = document.getElementById("waterBar");
    const messageArea = document.getElementById("messageArea");
    const gameArea = document.getElementById("gameArea");
    const goodItem = document.getElementById("goodItem");
    const badItem = document.getElementById("badItem");
    const startBtn = document.getElementById("startBtn");
    const resetBtn = document.getElementById("resetBtn");
    const confettiContainer = document.getElementById("confettiContainer");
    const winBanner = document.getElementById("winBanner");

    let score = 0;
    let timeLeft = 30;
    let hitsLeft = 5;
    let gameRunning = false;
    let timerInterval = null;
    let spawnInterval = null;

    function randomPosition(item) {
      const areaWidth = gameArea.clientWidth;
      const areaHeight = gameArea.clientHeight;

      const itemWidth = item.offsetWidth || 60;
      const itemHeight = item.offsetHeight || 60;

      const minTop = 60;
      const maxLeft = areaWidth - itemWidth;
      const maxTop = areaHeight - itemHeight - 10;

      const left = Math.floor(Math.random() * maxLeft);
      const top = Math.floor(Math.random() * (maxTop - minTop) + minTop);

      item.style.left = left + "px";
      item.style.top = top + "px";
    }

    function updateDisplay() {
      scoreEl.textContent = score;
      timeEl.textContent = timeLeft;
      hitsLeftEl.textContent = hitsLeft;

      const waterPercent = (hitsLeft / 5) * 100;
      waterBar.style.width = waterPercent + "%";
    }

    function hideItems() {
      goodItem.style.display = "none";
      badItem.style.display = "none";
    }

    function showItems() {
      if (!gameRunning) return;

      const showBad = Math.random() < 0.4;

      randomPosition(goodItem);
      goodItem.style.display = "flex";

      if (showBad) {
        randomPosition(badItem);
        badItem.style.display = "flex";
      } else {
        badItem.style.display = "none";
      }
    }
function launchConfetti() {
  confettiContainer.innerHTML = "";
  winBanner.style.display = "block";

  const colors = ["#FFC907", "#2E9DF7", "#ffffff", "#999999"];

  for (let i = 0; i < 35; i++) {
    const piece = document.createElement("div");
    piece.classList.add("confetti");
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.6 + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;

    confettiContainer.appendChild(piece);
  }

  setTimeout(() => {
    confettiContainer.innerHTML = "";
  }, 2800);
}
  function endGame(reason) {
  gameRunning = false;
  clearInterval(timerInterval);
  clearInterval(spawnInterval);
  hideItems();

  if (reason === "time") {
    launchConfetti();
    messageArea.textContent = `Time's up! Final score: ${score}. Every drop counts in the fight for clean water!`;
  } else if (reason === "water") {
    winBanner.style.display = "none";
    confettiContainer.innerHTML = "";
    messageArea.textContent = `Game over! You ran out of water. Final score: ${score}.`;
  }
}
    function startGame() {
      if (gameRunning) return;

      score = 0;
      timeLeft = 30;
      hitsLeft = 5;
      gameRunning = true;

      updateDisplay();
      messageArea.textContent = "Collect clean water and avoid hazards!";
      showItems();

      timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
          endGame("time");
        }
      }, 1000);

      spawnInterval = setInterval(() => {
        showItems();
      }, 1200);
    }

    function resetGame() {
      clearInterval(timerInterval);
      clearInterval(spawnInterval);

      score = 0;
      timeLeft = 30;
      hitsLeft = 5;
      gameRunning = false;

      updateDisplay();
      hideItems();
      winBanner.style.display = "none";
      confettiContainer.innerHTML = "";
      messageArea.textContent = "Click Start to begin!";
    }

    goodItem.addEventListener("click", () => {
      if (!gameRunning) return;

      score += 10;
      messageArea.textContent = "Nice! You collected clean water.";
      showItems();
      updateDisplay();
    });

    badItem.addEventListener("click", () => {
      if (!gameRunning) return;

      score -= 5;
      hitsLeft--;

      messageArea.textContent = "Careful! You hit a hazard and lost water.";
      updateDisplay();

      if (hitsLeft <= 0) {
        endGame("water");
        return;
      }

      showItems();
    });

    startBtn.addEventListener("click", startGame);
    resetBtn.addEventListener("click", resetGame);

  updateDisplay();
  hideItems();