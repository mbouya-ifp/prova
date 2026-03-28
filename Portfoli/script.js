const colors = [
  '#6e2330',
  '#3a506b',
  '#2a9d8f',
  '#8338ec',
  '#ff006e',
  '#fb8500',
  '#264653',
  '#e63946',
  '#457b9d',
  '#588157',
  '#b56576',
  '#4361ee',
  '#f72585',
  '#1d3557'
];

const grid = document.getElementById('grid');
const overlay = document.getElementById('overlay');

for (let i = 1; i <= 28; i++) {
  const card = document.createElement('div');
  card.className = 'card';
  card.textContent = String(i).padStart(2, '0');
  card.onclick = () => openOverlay(i);
  grid.appendChild(card);
}

function openOverlay(num) {
  overlay.style.background = colors[(num - 1) % colors.length];
  overlay.classList.add('show');
}

function closeOverlay() {
  overlay.classList.remove('show');
}