/* 1. DATA & GLOBALE VARIABLER */
const babelBricks = [
  {
    id: 1,
    piece: "Rød Rubin",
    flavor: "Vildt Granatæble",
    price: 12,
    color: "#e8444a",
    height: 20,
  },
  {
    id: 2,
    piece: "Blå Safir",
    flavor: "Himmel-Bær",
    price: 15,
    color: "#3b6fd4",
    height: 25,
  },
  {
    id: 3,
    piece: "Gylden Blok",
    flavor: "Flydende Honning",
    price: 12,
    color: "#f5c842",
    height: 20,
  },
  {
    id: 4,
    piece: "Grøn Jade",
    flavor: "Hængende Haver-Mynte",
    price: 12,
    color: "#4caf50",
    height: 20,
  },
  {
    id: 5,
    piece: "Lilla Ametyst",
    flavor: "Kongelig Lakrids",
    price: 15,
    color: "#9b6fd4",
    height: 25,
  },
  {
    id: 6,
    piece: "Orange Mursten",
    flavor: "Brændt Karamell",
    price: 12,
    color: "#f57c42",
    height: 20,
  },
  {
    id: 7,
    piece: "Pink Marmor",
    flavor: "Babylon-Rose",
    price: 15,
    color: "#f07ab0",
    height: 25,
  },
  {
    id: 8,
    piece: "Brun Basalt",
    flavor: "Mørk Kakao-Jord",
    price: 18,
    color: "#6b3a2a",
    height: 30,
  },
  {
    id: 9,
    piece: "Hvid Kvarts",
    flavor: "Sky-Skum",
    price: 15,
    color: "#f5efe0",
    height: 25,
  },
  {
    id: 10,
    piece: "Turkis Flise",
    flavor: "Eufrat-Friskhed",
    price: 15,
    color: "#2dbfa8",
    height: 25,
  },
];

const MAX_HEIGHT = 150;
let userTowerHeight = 0;
let brickCount = 0;
let totalSpent = 0;

// Dynamisk højdevisning
let heightDisplay = document.createElement("div");
heightDisplay.id = "height-counter";
heightDisplay.style.fontSize = "1.3rem";
heightDisplay.style.margin = "1rem 0";
document.querySelector(".tower-section").prepend(heightDisplay);

/* 2. SPIL-LOGIK (TÅRN-BYGNING) */
function addBrick(brick) {
  if (userTowerHeight + brick.height > MAX_HEIGHT) {
    triggerCollapse();
    alert("Tårnet er for højt! Gud forvirrer dit slik...");
  } else {
    renderBrick(brick);
  }
}

function renderBrick(brick) {
  const brickElement = document.createElement("div");
  brickElement.className = "brick";
  brickElement.style.backgroundColor = brick.color;
  brickElement.style.height = brick.height + "px";
  brickElement.textContent = brick.flavor;
  brickElement.title = `${brick.flavor} - ${brick.price} kr`;

  document.getElementById("player-tower").appendChild(brickElement);

  userTowerHeight += brick.height;
  brickCount++;
  totalSpent += brick.price;

  updateUI();
}

function triggerCollapse() {
  const godMessage = document.getElementById("god");
  const tower = document.getElementById("player-tower");
  const gameOverDiv = document.getElementById("game-over");

  godMessage.classList.remove("hidden");

  setTimeout(() => {
    tower.classList.add("collapse");
  }, 800);

  setTimeout(() => {
    gameOverDiv.innerHTML = `
      <h2>SPIL SLUT!</h2>
      <p>Tårnet nåede en højde på ${userTowerHeight} px (${brickCount} brikker)</p>
      <p>Brugt: ${totalSpent} kr</p>
      <button onclick="resetGame()">Prøv igen!</button>`;
    gameOverDiv.classList.remove("hidden");
  }, 1800);
}

function resetGame() {
  userTowerHeight = 0;
  brickCount = 0;
  totalSpent = 0;

  document.getElementById("player-tower").innerHTML = "";
  document.getElementById("player-tower").classList.remove("collapse");
  document.getElementById("god").classList.add("hidden");
  document.getElementById("game-over").classList.add("hidden");

  updateUI();
}

function updateUI() {
  const statusText = `Højde: ${userTowerHeight} / ${MAX_HEIGHT} px`;
  heightDisplay.textContent = statusText;
  document.getElementById("cart-info").textContent =
    `${statusText} | Total: ${totalSpent} kr`;
  document.getElementById("order-button").disabled = brickCount === 0;
}

/* 3. BUTIKS-LOGIK (STATUS & PRODUKTER) */
function isShopOpen() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();

  // Weekend tider: 10-16, Hverdage: 10-19
  const openingTime = 10;
  const closingTime = day === 0 || day === 6 ? 16 : 19;

  return hour >= openingTime && hour < closingTime;
}

function updateShopStatus() {
  const status = document.getElementById("shop-status");
  if (isShopOpen()) {
    status.textContent = "Velkommen. Vi er åben nu!";
    status.className = "shop-status open";
  } else {
    status.textContent =
      "Vi har desværre lukket i øjeblikket. Kom forbi i morgen.";
    status.className = "shop-status closed";
  }
}

/* 4. RENDERING AF INTERFACE */
function initBrickButtons() {
  const container = document.getElementById("brick-buttons");
  container.innerHTML = "";

  babelBricks.forEach((brick) => {
    const button = document.createElement("button");
    button.className = "brick-button";
    button.style.backgroundColor = brick.color;
    button.textContent = brick.flavor;
    button.onclick = () => addBrick(brick);
    container.appendChild(button);
  });
}

function initProductGrid() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  babelBricks.forEach((brick) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-color" style="background-color: ${brick.color}">${brick.flavor}</div>
      <div>
        <h3>${brick.piece}</h3>
        <p>Smag: ${brick.flavor}</p>
        <p><strong>Pris: ${brick.price} kr.</strong></p>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* 5. INITIALISERING & EVENTS */
document.addEventListener("DOMContentLoaded", () => {
  initBrickButtons();
  initProductGrid();
  updateShopStatus();
  updateUI();
});

document.getElementById("order-button").addEventListener("click", () => {
  const now = new Date();
  const time = now.toLocaleTimeString("da-DK", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const kvittering = `
    --- KVITTERING FRA BABEL SLIKBUTIK ---
    Tidspunkt: Kl. ${time}
    Antal brikker: ${brickCount} stk.
    Total pris: ${totalSpent} kr.
    
    Tak for din bestilling! Din pose bliver pakket nu.
  `;

  alert(kvittering);
  resetGame();
});
