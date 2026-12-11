const yesButton = document.querySelector('.Yes-game');
const noButton = document.querySelector('.No-game');
const gameContainer = document.querySelector('.hide-show');
const noContainer = document.querySelector('.No');

function setGameChoice(wantsToPlay) {
  if (wantsToPlay) {
    gameContainer.style.display = 'block';
    noContainer.style.display = 'none';
    noContainer.innerHTML = '';
    
  }else {
    gameContainer.style.display = 'none';
    noContainer.style.display = 'block';
    noContainer.innerHTML =
      '<p class="no-text"><strong>THEN FUCK OFF</strong></p><img src="fuck off.jpeg" alt="fuck off">';
  }
}

yesButton.addEventListener('click', () => {
  setGameChoice(true);
});

noButton.addEventListener('click', () => {
  setGameChoice(false);
});

let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  loses: 0,
  ties: 0
};

function playgame(playerMove) {
  const computerMove = pickComputerMove();
  let result = '';

  if (playerMove === 'restart') {
    score.wins = 0;
    score.loses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    updateScoreElement();
    document.querySelector('.js-result').innerHTML = 'You restarted the score';
    document.querySelector('.js-moves').innerHTML = '';
    document.querySelector('.js-log').innerHTML = '';
    return;
  }

  if (playerMove === 'Rock') {
    if (computerMove === 'Scissors') {
      result = 'You win';
    } else if (computerMove === 'Paper') {
      result = 'You lost';
    } else if (computerMove === 'Rock') {
      result = "It's tie";
    }
  } else if (playerMove === 'Paper') {
    if (computerMove === 'Scissors') {
      result = 'You lost';
    } else if (computerMove === 'Rock') {
      result = 'You win';
    } else if (computerMove === 'Paper') {
      result = "It's tie";
    }
  } else if (playerMove === 'Scissors') {
    if (computerMove === 'Scissors') {
      result = "It's tie";
    } else if (computerMove === 'Paper') {
      result = 'You win';
    } else if (computerMove === 'Rock') {
      result = 'You lost';
    }
  }

  let resultImge = '';
  if (result === 'You win') {
    score.wins += 1;
    resultImge = '<img src="happy win.jpeg" alt="lol">';
  } else if (result === 'You lost') {
    score.loses += 1;
    resultImge = '<img src="sad lose.jpeg" alt="sad">';
  } else if (result === "It's tie") {
    score.ties += 1;
    resultImge = '<img src="tie tied.jpeg" alt="moger">';
  }

  localStorage.setItem('score', JSON.stringify(score));

  updateScoreElement();

  document.querySelector('.js-result').innerHTML =
    `The computer chose: ${computerMove}, so ${result}<br>${resultImge}`;
  document.querySelector('.js-moves').innerHTML = `You ${playerMove} - ${computerMove} Computer`;
}

function updateScoreElement() {
  document.querySelector('.js-score').innerHTML =
    `Wins: ${score.wins}, Losses: ${score.loses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
  const randomNum = Math.random();
  let computerMove = '';

  if (randomNum >= 0 && randomNum < 1 / 3) {
    computerMove = 'Rock';
  } else if (randomNum >= 1 / 3 && randomNum < 2 / 3) {
    computerMove = 'Scissors';
  } else {
    computerMove = 'Paper';
  }

  return computerMove;
}