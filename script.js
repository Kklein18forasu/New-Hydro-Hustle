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

    // Difficulty buttons
    const easyBtn = document.getElementById("easyBtn");
    const normalBtn = document.getElementById("normalBtn");
    const hardBtn = document.getElementById("hardBtn");

    let score = 0;
    let timeLeft = 30;
    let hitsLeft = 5;
    let gameRunning = false;
    let timerInterval = null;
    let spawnInterval = null;
    let difficulty = "normal"; // Default difficulty

    // Milestone messages
    const milestones = {
      50: "Great job!",
      100: "Halfway there!",
      150: "You're on fire!",
      200: "Amazing progress!",
      250: "Almost there!",
      300: "Legendary score!"
    };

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
      hitsLeft = 5;
      gameRunning = true;

      // Set time based on difficulty
      if (difficulty === "easy") {
        timeLeft = 40;
      } else if (difficulty === "normal") {
        timeLeft = 30;
      } else if (difficulty === "hard") {
        timeLeft = 20;
      }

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

      // Set spawn speed based on difficulty
      let spawnSpeed = 1200; // Normal
      if (difficulty === "easy") {
        spawnSpeed = 1500;
      } else if (difficulty === "hard") {
        spawnSpeed = 800;
      }

      spawnInterval = setInterval(() => {
        showItems();
      }, spawnSpeed);
    }

    function resetGame() {
      clearInterval(timerInterval);
      clearInterval(spawnInterval);

      score = 0;
      // Reset time based on difficulty
      if (difficulty === "easy") {
        timeLeft = 40;
      } else if (difficulty === "normal") {
        timeLeft = 30;
      } else if (difficulty === "hard") {
        timeLeft = 20;
      }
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
      goodItem.style.display = "none"; // Hide immediately
      messageArea.textContent = "Nice! You collected clean water.";

      // Check for milestone
      if (milestones[score]) {
        messageArea.textContent = milestones[score];
      }

      showItems();
      updateDisplay();
    });

    badItem.addEventListener("click", () => {
      if (!gameRunning) return;

      score -= 5;
      hitsLeft--;
      badItem.style.display = "none"; // Hide immediately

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

    // Difficulty button event listeners
    easyBtn.addEventListener("click", () => {
      setDifficulty("easy");
    });
    normalBtn.addEventListener("click", () => {
      setDifficulty("normal");
    });
    hardBtn.addEventListener("click", () => {
      setDifficulty("hard");
    });

    // Function to set difficulty
    function setDifficulty(newDifficulty) {
      difficulty = newDifficulty;
      // Update button styles
      document.querySelectorAll(".diff-btn").forEach(btn => btn.classList.remove("active"));
      if (newDifficulty === "easy") easyBtn.classList.add("active");
      else if (newDifficulty === "normal") normalBtn.classList.add("active");
      else if (newDifficulty === "hard") hardBtn.classList.add("active");
      // Reset game if not running
      if (!gameRunning) {
        resetGame();
      }
    }

  updateDisplay();
  hideItems();