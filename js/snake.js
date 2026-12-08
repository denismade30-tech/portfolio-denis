// ==========================================================================
// Game Snake Sederhana — HTML5 Canvas + Vanilla JavaScript
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("snake-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Elemen UI
  const scoreEl = document.getElementById("snake-score");
  const highScoreEl = document.getElementById("snake-high-score");
  const statusEl = document.getElementById("snake-status");
  const overlayEl = document.getElementById("snake-overlay");
  const overlayTitleEl = document.getElementById("snake-overlay-title");
  const overlayDescEl = document.getElementById("snake-overlay-desc");
  const overlayBtn = document.getElementById("snake-overlay-btn");
  const toggleBtn = document.getElementById("snake-toggle-btn");
  const restartBtn = document.getElementById("snake-restart-btn");
  const speedSelect = document.getElementById("snake-speed");
  const dpadButtons = document.querySelectorAll("[data-direction]");

  // Konstanta Papan (20 x 20 kotak pada kanvas 400 x 400 px)
  const GRID_COUNT = 20;
  const TILE_SIZE = canvas.width / GRID_COUNT;
  const STORAGE_KEY = "portfolio_snake_high_score";

  const DIRECTIONS = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 },
  };

  const OPPOSITE = {
    UP: "DOWN",
    DOWN: "UP",
    LEFT: "RIGHT",
    RIGHT: "LEFT",
  };

  // State Permainan
  let snake = [];
  let food = { x: 14, y: 10 };
  let direction = "RIGHT";
  let directionQueue = [];
  let score = 0;
  let highScore = loadHighScore();
  let status = "ready"; // "ready" | "playing" | "paused" | "gameover" | "won"
  let tickMs = Number(speedSelect.value) || 120;
  let loopId = null;

  highScoreEl.textContent = String(highScore);
  resetState();
  draw();

  // --------------------------------------------------------------------------
  // Penyimpanan High Score Lokal (aman jika browser membatasi localStorage)
  // --------------------------------------------------------------------------
  function loadHighScore() {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      return Number.isFinite(saved) && saved > 0 ? saved : 0;
    } catch {
      return 0;
    }
  }

  function saveHighScore(value) {
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Abaikan jika penyimpanan lokal dinonaktifkan
    }
  }

  // --------------------------------------------------------------------------
  // Inisialisasi & Reset State
  // --------------------------------------------------------------------------
  function resetState() {
    stopLoop();
    snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ];
    direction = "RIGHT";
    directionQueue = [];
    score = 0;
    food = spawnFood();
    status = "ready";
    updateUI();
  }

  function spawnFood() {
    const emptyCells = [];
    for (let y = 0; y < GRID_COUNT; y++) {
      for (let x = 0; x < GRID_COUNT; x++) {
        const occupied = snake.some((part) => part.x === x && part.y === y);
        if (!occupied) {
          emptyCells.push({ x, y });
        }
      }
    }

    if (emptyCells.length === 0) return null;
    const index = Math.floor(Math.random() * emptyCells.length);
    return emptyCells[index];
  }

  // --------------------------------------------------------------------------
  // Kontrol Siklus Loop (Mulai, Jeda, Restart, Game Over)
  // --------------------------------------------------------------------------
  function startLoop() {
    stopLoop();
    loopId = window.setInterval(step, tickMs);
  }

  function stopLoop() {
    if (loopId !== null) {
      window.clearInterval(loopId);
      loopId = null;
    }
  }

  function startGame() {
    if (status === "gameover" || status === "won") {
      resetState();
    }
    status = "playing";
    updateUI();
    startLoop();
  }

  function pauseGame() {
    if (status !== "playing") return;
    status = "paused";
    stopLoop();
    updateUI();
  }

  function restartGame() {
    resetState();
    status = "playing";
    updateUI();
    startLoop();
  }

  function endGame(isWin) {
    stopLoop();
    status = isWin ? "won" : "gameover";
    if (score > highScore) {
      highScore = score;
      saveHighScore(highScore);
    }
    updateUI();
  }

  // --------------------------------------------------------------------------
  // Logika Satu Langkah Permainan (Dipanggil setiap tickMs)
  // --------------------------------------------------------------------------
  function step() {
    if (status !== "playing") return;

    // Ambil arah berikutnya dari antrean agar input cepat tidak menyebabkan tabrakan balik
    if (directionQueue.length > 0) {
      direction = directionQueue.shift();
    }

    const vector = DIRECTIONS[direction];
    const nextHead = {
      x: snake[0].x + vector.x,
      y: snake[0].y + vector.y,
    };

    // 1. Cek tabrakan dinding
    const hitWall =
      nextHead.x < 0 ||
      nextHead.x >= GRID_COUNT ||
      nextHead.y < 0 ||
      nextHead.y >= GRID_COUNT;

    if (hitWall) {
      endGame(false);
      return;
    }

    const willEat = food !== null && nextHead.x === food.x && nextHead.y === food.y;

    // 2. Cek tabrakan dengan tubuh sendiri (ekor yang bergeser diabaikan jika tidak makan)
    const bodyToCheck = willEat ? snake : snake.slice(0, -1);
    const hitSelf = bodyToCheck.some(
      (part) => part.x === nextHead.x && part.y === nextHead.y
    );

    if (hitSelf) {
      endGame(false);
      return;
    }

    // 3. Gerakkan ular: tambah kepala baru
    snake.unshift(nextHead);

    if (willEat) {
      score += 10;
      if (score > highScore) {
        highScore = score;
        saveHighScore(highScore);
      }

      food = spawnFood();
      if (food === null) {
        draw();
        endGame(true);
        return;
      }
      updateUI();
    } else {
      // Hapus ekor paling belakang jika tidak makan
      snake.pop();
    }

    draw();
  }

  // --------------------------------------------------------------------------
  // Mengatur Arah Gerakan (Mencegah putar balik 180 derajat)
  // --------------------------------------------------------------------------
  function queueDirection(newDir) {
    if (!DIRECTIONS[newDir] || status !== "playing") return;

    const lastPlannedDir =
      directionQueue.length > 0
        ? directionQueue[directionQueue.length - 1]
        : direction;

    if (newDir === lastPlannedDir || newDir === OPPOSITE[lastPlannedDir]) {
      return;
    }

    if (directionQueue.length < 2) {
      directionQueue.push(newDir);
    }
  }

  // --------------------------------------------------------------------------
  // Menggambar Papan, Makanan & Ular di Canvas
  // --------------------------------------------------------------------------
  function draw() {
    const isLight =
      document.documentElement.getAttribute("data-theme") === "light";

    // Latar papan
    ctx.fillStyle = isLight ? "#f1efe8" : "#181a18";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Garis kotak tipis agar posisi mudah dibaca
    ctx.strokeStyle = isLight ? "#e4e0d5" : "#252825";
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID_COUNT; i++) {
      const pos = i * TILE_SIZE;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, canvas.height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(canvas.width, pos);
      ctx.stroke();
    }

    // Gambar makanan
    if (food) {
      const centerX = food.x * TILE_SIZE + TILE_SIZE / 2;
      const centerY = food.y * TILE_SIZE + TILE_SIZE / 2;
      ctx.fillStyle = isLight ? "#c2412d" : "#e06c55";
      ctx.beginPath();
      ctx.arc(centerX, centerY, TILE_SIZE * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gambar tubuh dan kepala ular
    snake.forEach((segment, index) => {
      const x = segment.x * TILE_SIZE + 2;
      const y = segment.y * TILE_SIZE + 2;
      const size = TILE_SIZE - 4;

      if (isLight) {
        ctx.fillStyle = index === 0 ? "#1a3f34" : "#245446";
      } else {
        ctx.fillStyle = index === 0 ? "#6bc4a6" : "#48967c";
      }
      drawRoundedRect(x, y, size, size, 4);
    });
  }

  function drawRoundedRect(x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
  }

  // --------------------------------------------------------------------------
  // Pembaruan Tampilan HUD & Overlay
  // --------------------------------------------------------------------------
  function updateUI() {
    scoreEl.textContent = String(score);
    highScoreEl.textContent = String(highScore);

    const statusLabels = {
      ready: "Siap",
      playing: "Main",
      paused: "Jeda",
      gameover: "Game Over",
      won: "Menang!",
    };
    statusEl.textContent = statusLabels[status] || "Siap";

    if (status === "playing") {
      overlayEl.hidden = true;
      toggleBtn.textContent = "Jeda";
      return;
    }

    overlayEl.hidden = false;

    if (status === "ready") {
      toggleBtn.textContent = "Mulai";
      overlayTitleEl.textContent = "Siap Bermain?";
      overlayDescEl.textContent =
        "Makan titik merah untuk menambah skor dan hindari menabrak dinding atau tubuh ular sendiri.";
      overlayBtn.textContent = "Mulai Game";
    } else if (status === "paused") {
      toggleBtn.textContent = "Lanjut";
      overlayTitleEl.textContent = "Permainan Dijeda";
      overlayDescEl.textContent = "Tekan Lanjut atau tombol Spasi untuk melanjutkan.";
      overlayBtn.textContent = "Lanjut";
    } else if (status === "won") {
      toggleBtn.textContent = "Main Lagi";
      overlayTitleEl.textContent = "Papan Penuh!";
      overlayDescEl.textContent = `Luar biasa! Skor akhir kamu: ${score}.`;
      overlayBtn.textContent = "Main Lagi";
    } else {
      toggleBtn.textContent = "Mulai Lagi";
      overlayTitleEl.textContent = "Game Over";
      overlayDescEl.textContent = `Skor akhir kamu: ${score}. Tekan Restart untuk mencoba lagi.`;
      overlayBtn.textContent = "Restart";
    }
  }

  // --------------------------------------------------------------------------
  // Event Listener: Tombol UI, D-Pad & Keyboard
  // --------------------------------------------------------------------------
  toggleBtn.addEventListener("click", () => {
    if (status === "playing") {
      pauseGame();
    } else {
      startGame();
    }
  });

  overlayBtn.addEventListener("click", () => {
    if (status === "gameover" || status === "won") {
      restartGame();
    } else {
      startGame();
    }
  });

  restartBtn.addEventListener("click", restartGame);

  speedSelect.addEventListener("change", () => {
    tickMs = Number(speedSelect.value) || 120;
    if (status === "playing") {
      startLoop();
    }
  });

  dpadButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      queueDirection(btn.getAttribute("data-direction"));
    });
  });

  document.addEventListener("keydown", (event) => {
    const isFormField = event.target.closest("select, input, textarea");
    if (isFormField) return;

    const keyMap = {
      ArrowUp: "UP",
      ArrowDown: "DOWN",
      ArrowLeft: "LEFT",
      ArrowRight: "RIGHT",
      w: "UP",
      W: "UP",
      s: "DOWN",
      S: "DOWN",
      a: "LEFT",
      A: "LEFT",
      d: "RIGHT",
      D: "RIGHT",
    };

    const mappedDir = keyMap[event.key];
    if (mappedDir) {
      // Cegah halaman tergulir hanya saat game aktif berjalan agar tidak mengganggu navigasi
      if (status === "playing") {
        if (event.key.startsWith("Arrow")) {
          event.preventDefault();
        }
        queueDirection(mappedDir);
      }
      return;
    }

    // Jangan bajak tombol Spasi/R jika fokus berada di tautan atau tombol navigasi
    const isInteractiveElement = event.target.closest("a, button");

    if (event.code === "Space" && !isInteractiveElement) {
      event.preventDefault();
      if (status === "playing") {
        pauseGame();
      } else {
        startGame();
      }
      return;
    }

    if ((event.key === "r" || event.key === "R") && !isInteractiveElement) {
      restartGame();
    }
  });
});
