const choices = {
  rock: { emoji: '🪨', label: 'Piedra', beats: 'scissors' },
  paper: { emoji: '📄', label: 'Papel', beats: 'rock' },
  scissors: { emoji: '✂️', label: 'Tijeras', beats: 'paper' },
};

let playerScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll('.choice-btn');
const resultEl = document.getElementById('result');
const computerEmojiEl = document.getElementById('computerEmoji');
const computerLabelEl = document.getElementById('computerLabel');
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const resetBtn = document.getElementById('resetBtn');

function getRandomChoice() {
  const keys = Object.keys(choices);
  return keys[Math.floor(Math.random() * keys.length)];
}

function updateScores() {
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
}

function setActiveButton(selectedChoice) {
  buttons.forEach((button) => {
    button.classList.toggle('active', button.dataset.choice === selectedChoice);
  });
}

function playRound(playerChoice) {
  const computerChoice = getRandomChoice();
  const playerData = choices[playerChoice];
  const computerData = choices[computerChoice];

  computerEmojiEl.textContent = computerData.emoji;
  computerLabelEl.textContent = computerData.label;
  setActiveButton(playerChoice);

  if (playerChoice === computerChoice) {
    resultEl.textContent = '¡Empate! Ambos eligieron lo mismo.';
    resultEl.style.color = '#2ec4b6';
    return;
  }

  if (playerData.beats === computerChoice) {
    playerScore += 1;
    resultEl.textContent = `¡Ganaste! ${playerData.label} vence a ${computerData.label}.`;
    resultEl.style.color = '#2ec4b6';
  } else {
    computerScore += 1;
    resultEl.textContent = `¡Perdiste! ${computerData.label} vence a ${playerData.label}.`;
    resultEl.style.color = '#ff6b6b';
  }

  updateScores();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    playRound(button.dataset.choice);
  });
});

resetBtn.addEventListener('click', () => {
  playerScore = 0;
  computerScore = 0;
  updateScores();
  resultEl.textContent = 'Elige una opción para empezar.';
  resultEl.style.color = '#1f2a44';
  computerEmojiEl.textContent = '❓';
  computerLabelEl.textContent = 'Esperando tu elección...';
  setActiveButton('');
});

updateScores();
