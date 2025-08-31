let playerScore = 0;
let computerScore = 0;

function play(playerChoice) {
  const choices = ['✊', '✋', '✌️'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let resultText = '';

  if (playerChoice === computerChoice) {
    resultText = `เสมอ! สมาร์ทออก ${computerChoice}`;
  } else if (
    (playerChoice === '✊' && computerChoice === '✌️') ||
    (playerChoice === '✋' && computerChoice === '✊') ||
    (playerChoice === '✌️' && computerChoice === '✋')
  ) {
    resultText = `คุณชนะ! สมาร์ทออก ${computerChoice}`;
    playerScore++;
    createConfetti(); // 🎉 เอฟเฟกต์ตอนชนะ
  } else {
    resultText = `คุณแพ้! สมาร์ทออก ${computerChoice}`;
    computerScore++;
  }

  document.getElementById('result').textContent = resultText;
  document.getElementById('score').textContent = `คุณ: ${playerScore} | เรา: ${computerScore}`;
  
  const resultDiv = document.getElementById('result');
  resultDiv.style.transform = 'scale(1.3)';
  setTimeout(() => {
    resultDiv.style.transform = 'scale(1)';
  }, 200);
}

function resetScore() {
  playerScore = 0;
  computerScore = 0;
  document.getElementById('result').textContent = 'เลือกเลย 💕';
  document.getElementById('score').textContent = 'คุณ: 0 | สมาร์ท: 0';
}

function createConfetti() {
  for (let i = 0; i < 15; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    document.body.appendChild(confetti);

    
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.backgroundColor = randomColor();

 
    setTimeout(() => confetti.remove(), 2000);
  }
}

function randomColor() {
  const colors = ['#ff69b4', '#ffcc00', '#00ccff', '#66ff66', '#ff6666'];
  return colors[Math.floor(Math.random() * colors.length)];
}
