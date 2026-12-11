'use strict';

const board = document.getElementById('tablero');
const movesLabel = document.getElementById('movimientos');
const pairsLabel = document.getElementById('parejas');
const statusLabel = document.getElementById('estado-juego');
const restart = document.getElementById('reiniciar-juego');
const symbols = ['🎮', '🎵', '📷', '🎨', '🧵', '⭐'];
let firstCard = null;
let locked = false;
let moves = 0;
let pairs = 0;
let pendingTurn = null;

function reveal(card) {
  card.textContent = card.dataset.symbol;
  card.classList.add('is-open');
  card.setAttribute('aria-label', `Tarjeta ${card.dataset.position}: ${card.dataset.symbol}`);
  card.setAttribute('aria-pressed', 'true');
}

function hide(card) {
  card.textContent = '?';
  card.classList.remove('is-open');
  card.setAttribute('aria-label', `Tarjeta ${card.dataset.position}: oculta`);
  card.setAttribute('aria-pressed', 'false');
}

function choose(card) {
  if (locked || card === firstCard || card.classList.contains('is-matched')) return;
  reveal(card);
  if (!firstCard) {
    firstCard = card;
    statusLabel.textContent = 'Ahora elige otra tarjeta.';
    return;
  }
  moves += 1;
  movesLabel.textContent = moves;
  const previous = firstCard;
  firstCard = null;
  if (previous.dataset.symbol === card.dataset.symbol) {
    previous.classList.add('is-matched');
    card.classList.add('is-matched');
    previous.setAttribute('aria-disabled', 'true');
    card.setAttribute('aria-disabled', 'true');
    pairs += 1;
    pairsLabel.textContent = pairs;
    statusLabel.textContent = pairs === symbols.length
      ? `¡Ganaste! Encontraste todas las parejas en ${moves} movimientos.`
      : '¡Encontraste una pareja! Sigue jugando.';
    return;
  }
  locked = true;
  statusLabel.textContent = 'No coinciden. Recuerda sus posiciones.';
  pendingTurn = setTimeout(() => {
    hide(previous);
    hide(card);
    locked = false;
    pendingTurn = null;
    statusLabel.textContent = 'Elige dos tarjetas de nuevo.';
  }, 900);
}

function newGame() {
  clearTimeout(pendingTurn);
  pendingTurn = null;
  firstCard = null;
  locked = false;
  moves = 0;
  pairs = 0;
  movesLabel.textContent = '0';
  pairsLabel.textContent = '0';
  statusLabel.textContent = 'Elige una tarjeta para empezar.';
  board.replaceChildren();
  const deck = [...symbols, ...symbols];
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  deck.forEach((symbol, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'memory-card';
    card.dataset.symbol = symbol;
    card.dataset.position = index + 1;
    hide(card);
    card.addEventListener('click', () => choose(card));
    board.append(card);
  });
}

restart.addEventListener('click', newGame);
newGame();
