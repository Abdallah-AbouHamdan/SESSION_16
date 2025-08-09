 let board = [];
 let emptyTile = { row: 3, col: 3 };
 let moveCount = 0;
 let timer = 0;
 let timerInterval;
 let difficulty = "easy";
 const boardSize = 4;
 
 let sfxEnabled = true;
 let musicEnabled = false;
 const moveSound = new Audio("swap.wav");
 const winSound = new Audio("win.wav");
 const clickSound = new Audio("click.wav");
 const backgroundMusic = new Audio("bg.mp3");
 
 backgroundMusic.loop = true;
 
 moveSound.volume = 0.4;
 winSound.volume = 0.7;
 clickSound.volume = 0.3;
 backgroundMusic.volume = 0.3;

 const puzzleGrid = document.getElementById('puzzle-grid');
 const moveCountElement = document.getElementById('move-count');
 const timerElement = document.getElementById('timer');
 const shuffleBtn = document.getElementById('shuffle-btn');
 const solveBtn = document.getElementById('solve-btn');
 const resetBtn = document.getElementById('reset-btn');
 const playAgainBtn = document.getElementById('play-again');
 const winMessage = document.getElementById('win-message');
 const diffButtons = document.querySelectorAll('.diff-btn');
 const musicBtn = document.getElementById('music-btn');
 const sfxBtn = document.getElementById('sfx-btn');

 function initGame() {
     board = [];
     let counter = 1;
     for (let row = 0; row < boardSize; row++) {
         board[row] = [];
         for (let col = 0; col < boardSize; col++) {
             if (row === boardSize - 1 && col === boardSize - 1) {
                 board[row][col] = 0;
             } else {
                 board[row][col] = counter++;
             }
         }
     }
     
     emptyTile = { row: boardSize - 1, col: boardSize - 1 };
     renderBoard();
     resetGameStats();
 }

 function renderBoard() {
     puzzleGrid.innerHTML = '';
     
     for (let row = 0; row < boardSize; row++) {
         for (let col = 0; col < boardSize; col++) {
             const value = board[row][col];
             const tile = document.createElement('div');
             tile.classList.add('tile');
             
             if (value === 0) {
                 tile.classList.add('empty');
                 tile.textContent = '';
             } else {
                 tile.textContent = value;
                 tile.dataset.row = row;
                 tile.dataset.col = col;
                 tile.addEventListener('click', () => moveTile(row, col));
             }
             
             puzzleGrid.appendChild(tile);
         }
     }
 }

 function moveTile(row, col) {
     const rowDiff = Math.abs(row - emptyTile.row);
     const colDiff = Math.abs(col - emptyTile.col);
     const isAdjacent = (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
     
     if (isAdjacent) {
         if (sfxEnabled) {
             moveSound.currentTime = 0;
             moveSound.play();
         }
         
         board[emptyTile.row][emptyTile.col] = board[row][col];
         board[row][col] = 0;
         
         emptyTile = { row, col };
         
         renderBoard();
         
         moveCount++;
         moveCountElement.textContent = moveCount;
         
         if (checkWin()) {
             winGame();
         }
     }
 }

 function checkWin() {
     let counter = 1;
     for (let row = 0; row < boardSize; row++) {
         for (let col = 0; col < boardSize; col++) {
             if (row === boardSize - 1 && col === boardSize - 1) {
                 if (board[row][col] !== 0) return false;
             } else {
                 if (board[row][col] !== counter++) return false;
             }
         }
     }
     return true;
 }

 function winGame() {
     clearInterval(timerInterval);
     
     if (sfxEnabled) {
         winSound.currentTime = 0;
         winSound.play();
     }
     
     winMessage.classList.add('show');
 }

 function shuffleBoard() {
     clearInterval(timerInterval);
     
     if (sfxEnabled) {
         clickSound.currentTime = 0;
         clickSound.play();
     }
     
     let shuffleMoves;
     switch(difficulty) {
         case 'easy':
             shuffleMoves = 20;
             break;
         case 'medium':
             shuffleMoves = 50;
             break;
         case 'hard':
             shuffleMoves = 100;
             break;
         default:
             shuffleMoves = 30;
     }
     
     for (let i = 0; i < shuffleMoves; i++) {
         const possibleMoves = [];
         
         if (emptyTile.row > 0) possibleMoves.push({ row: emptyTile.row - 1, col: emptyTile.col });
         if (emptyTile.row < boardSize - 1) possibleMoves.push({ row: emptyTile.row + 1, col: emptyTile.col });
         if (emptyTile.col > 0) possibleMoves.push({ row: emptyTile.row, col: emptyTile.col - 1 });
         if (emptyTile.col < boardSize - 1) possibleMoves.push({ row: emptyTile.row, col: emptyTile.col + 1 });
         
         const move = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
         
         board[emptyTile.row][emptyTile.col] = board[move.row][move.col];
         board[move.row][move.col] = 0;
         emptyTile = move;
     }
     
     renderBoard();
     resetGameStats();
 }

 function resetGameStats() {
     clearInterval(timerInterval);
     moveCount = 0;
     timer = 0;
     moveCountElement.textContent = moveCount;
     timerElement.textContent = '00:00';
     winMessage.classList.remove('show');
     
     timerInterval = setInterval(() => {
         timer++;
         const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
         const seconds = (timer % 60).toString().padStart(2, '0');
         timerElement.textContent = `${minutes}:${seconds}`;
     }, 1000);
 }

 function solvePuzzle() {
     if (sfxEnabled) {
         clickSound.currentTime = 0;
         clickSound.play();
     }
          alert("Try to get the numbers in order from 1 to 15, with the empty space in the bottom right. Start by getting the top row in place, then the second row, and so on.");
 }

 function toggleMusic() {
     musicEnabled = !musicEnabled;
     
     if (musicEnabled) {
         backgroundMusic.play();
         musicBtn.textContent = "🔊 Music On";
     } else {
         backgroundMusic.pause();
         musicBtn.textContent = "🔈 Music Off";
     }
     
     if (sfxEnabled) {
         clickSound.currentTime = 0;
         clickSound.play();
     }
 }

 function toggleSFX() {
     sfxEnabled = !sfxEnabled;
     
     if (sfxEnabled) {
         sfxBtn.textContent = "🔊 SFX On";
     } else {
         sfxBtn.textContent = "🔈 SFX Off";
     }
     
     if (sfxEnabled) {
         clickSound.currentTime = 0;
         clickSound.play();
     }
 }

 shuffleBtn.addEventListener('click', shuffleBoard);
 solveBtn.addEventListener('click', solvePuzzle);
 resetBtn.addEventListener('click', () => {
     if (sfxEnabled) {
         clickSound.currentTime = 0;
         clickSound.play();
     }
     initGame();
 });
 playAgainBtn.addEventListener('click', () => {
     if (sfxEnabled) {
         clickSound.currentTime = 0;
         clickSound.play();
     }
     initGame();
 });

 diffButtons.forEach(button => {
     button.addEventListener('click', () => {
         if (sfxEnabled) {
             clickSound.currentTime = 0;
             clickSound.play();
         }
         
         diffButtons.forEach(btn => btn.classList.remove('active'));
         
         button.classList.add('active');
         
         difficulty = button.dataset.difficulty;
     });
 });

 musicBtn.addEventListener('click', toggleMusic);
 sfxBtn.addEventListener('click', toggleSFX);

 initGame();