// script.js
$(document).ready(function(){
    // Instructions for each game
    const gameInstructions = {
        clicker: "Click the button as many times as you can within 10 seconds! Try to get the highest score possible.",
        color: "Click on the colored box to change it to a random color. There's no goal - just enjoy the colors!",
        guess: "Try to guess the number between 1 and 10 that the computer is thinking of. You'll get hints if you're wrong.",
        memory: "Find all matching pairs of cards. Flip two cards at a time and remember their positions to make matches.",
        rps: "Choose Rock, Paper, or Scissors to play against the computer. Rock beats Scissors, Scissors beats Paper, Paper beats Rock.",
        tictactoe: "Get three of your marks (X) in a row horizontally, vertically, or diagonally before the computer (O) does.",
        snake: "Use arrow keys to control the snake. Eat food to grow longer. Avoid hitting the walls or yourself.",
        mole: "Whack the moles that pop up from their holes! You have 30 seconds to get as many points as possible.",
        typing: "Type the text shown as quickly and accurately as possible. Your words per minute (WPM) will be calculated.",
        hangman: "Guess the word by selecting letters. You can only make 6 wrong guesses before the hangman is complete."
    };

    // Show/Hide Games and Instructions
    $('.game-section').hide();
    
    function showGame(gameId, instructionKey) {
        $('.game-section').hide();
        $(`#${gameId}`).show();
        $('#game-instructions').html(`<h3>${$(`#${gameId} h2`).text()}</h3><p>${gameInstructions[instructionKey]}</p>`);
    }

    $('#clicker-game-btn').click(function(){ showGame('clicker-game', 'clicker'); startClickerGame(); });
    $('#color-game-btn').click(function(){ showGame('color-game', 'color'); });
    $('#guess-game-btn').click(function(){ showGame('guess-game', 'guess'); startGuessGame(); });
    $('#memory-game-btn').click(function(){ showGame('memory-game', 'memory'); initMemoryGame(); });
    $('#rps-game-btn').click(function(){ showGame('rps-game', 'rps'); });
    $('#tictactoe-game-btn').click(function(){ showGame('tictactoe-game', 'tictactoe'); initTicTacToe(); });
    $('#snake-game-btn').click(function(){ showGame('snake-game', 'snake'); });
    $('#mole-game-btn').click(function(){ showGame('mole-game', 'mole'); });
    $('#typing-game-btn').click(function(){ showGame('typing-game', 'typing'); });
    $('#hangman-game-btn').click(function(){ showGame('hangman-game', 'hangman'); initHangman(); });

    // ---------------- Clicker Game ----------------
    let clickScore = 0;
    let clickTimer;
    function startClickerGame(){
        clickScore = 0;
        $('#click-score').text(clickScore);
        $('#clicker-result').text('');
        let timeLeft = 10;
        $('#clicker-timer').text(timeLeft);

        clearInterval(clickTimer);
        clickTimer = setInterval(function(){
            timeLeft--;
            $('#clicker-timer').text(timeLeft);
            if(timeLeft <= 0){
                clearInterval(clickTimer);
                $('#clicker-result').text(`Time's up! Your score: ${clickScore}`);
                $('#click-button').prop('disabled', true);
            }
        }, 1000);

        $('#click-button').prop('disabled', false);
    }

    $('#click-button').click(function(){
        if (!$('#click-button').prop('disabled')) {
            clickScore++;
            $('#click-score').text(clickScore);
        }
    });

    // ---------------- Color Change Game ----------------
    const colors = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan", "magenta", "lime"];
    $('#color-box').click(function(){
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        $(this).css("background-color", randomColor);
    });

    // ---------------- Guess Number Game ----------------
    let targetNumber;
    function startGuessGame(){
        targetNumber = Math.floor(Math.random() * 10) + 1;
        $('#guess-result').text('');
        $('#guess-input').val('');
    }

    $('#guess-btn').click(function(){
        const guess = parseInt($('#guess-input').val());
        if (isNaN(guess) || guess < 1 || guess > 10) {
            $('#guess-result').text("Please enter a number between 1 and 10");
            return;
        }
        
        if(guess === targetNumber){
            $('#guess-result').text("🎉 Correct! You guessed the number.");
        } else if(guess < targetNumber){
            $('#guess-result').text("⬆ Try higher!");
        } else {
            $('#guess-result').text("⬇ Try lower!");
        }
    });

    // ---------------- Memory Game ----------------
    let memoryCards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moveCount = 0;
    let memoryLock = false;

    function initMemoryGame() {
        // Create pairs of cards
        memoryCards = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
        // Shuffle cards
        memoryCards.sort(() => Math.random() - 0.5);
        
        // Create card elements
        const board = $('#memory-board');
        board.empty();
        
        memoryCards.forEach((card, index) => {
            board.append(`<div class="memory-card" data-index="${index}" data-value="${card}">${card}</div>`);
        });
        
        flippedCards = [];
        matchedPairs = 0;
        moveCount = 0;
        $('#move-count').text(moveCount);
        $('#memory-result').text('');
    }

    $(document).on('click', '.memory-card', function() {
        if (memoryLock) return;
        if ($(this).hasClass('flipped') || $(this).hasClass('matched')) return;
        
        // Flip the card
        $(this).addClass('flipped');
        flippedCards.push($(this));
        
        // If two cards are flipped, check for match
        if (flippedCards.length === 2) {
            moveCount++;
            $('#move-count').text(moveCount);
            memoryLock = true;
            
            const firstCard = flippedCards[0].data('value');
            const secondCard = flippedCards[1].data('value');
            
            if (firstCard === secondCard) {
                // Match found
                flippedCards[0].addClass('matched');
                flippedCards[1].addClass('matched');
                flippedCards = [];
                memoryLock = false;
                
                matchedPairs++;
                
                // Check if all pairs are matched
                if (matchedPairs === 8) {
                    $('#memory-result').text(`You won in ${moveCount} moves!`);
                }
            } else {
                // No match, flip back
                setTimeout(() => {
                    flippedCards[0].removeClass('flipped');
                    flippedCards[1].removeClass('flipped');
                    flippedCards = [];
                    memoryLock = false;
                }, 1000);
            }
        }
    });

    $('#memory-restart').click(initMemoryGame);

    // ---------------- Rock Paper Scissors ----------------
    let rpsScore = 0;

    $('.rps-btn').click(function() {
        const playerChoice = $(this).data('choice');
        const choices = ['rock', 'paper', 'scissors'];
        const computerChoice = choices[Math.floor(Math.random() * 3)];
        
        $('#player-choice').text(playerChoice);
        $('#computer-choice').text(computerChoice);
        
        let outcome;
        if (playerChoice === computerChoice) {
            outcome = "It's a tie!";
        } else if (
            (playerChoice === 'rock' && computerChoice === 'scissors') ||
            (playerChoice === 'paper' && computerChoice === 'rock') ||
            (playerChoice === 'scissors' && computerChoice === 'paper')
        ) {
            outcome = "You win!";
            rpsScore++;
        } else {
            outcome = "Computer wins!";
        }
        
        $('#rps-outcome').text(outcome);
        $('#rps-score').text(rpsScore);
    });

    // ---------------- Tic Tac Toe ----------------
    let currentPlayer = 'x';
    let gameBoard = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;

    function initTicTacToe() {
        currentPlayer = 'x';
        gameBoard = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        
        $('.cell').removeClass('x o');
        $('#tictactoe-result').text('');
    }

    function checkWinner() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
            [0, 4, 8], [2, 4, 6]             // diagonals
        ];
        
        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
                return gameBoard[a];
            }
        }
        
        if (!gameBoard.includes('')) {
            return 'tie';
        }
        
        return null;
    }

    $(document).on('click', '.cell', function() {
        if (!gameActive) return;
        
        const index = $(this).data('index');
        
        if (gameBoard[index] !== '') return;
        
        gameBoard[index] = currentPlayer;
        $(this).addClass(currentPlayer);
        
        const winner = checkWinner();
        if (winner) {
            gameActive = false;
            if (winner === 'tie') {
                $('#tictactoe-result').text("It's a tie!");
            } else {
                $('#tictactoe-result').text(`Player ${winner.toUpperCase()} wins!`);
            }
        } else {
            // Switch player
            currentPlayer = currentPlayer === 'x' ? 'o' : 'x';
        }
    });

    $('#tictactoe-restart').click(initTicTacToe);

    // ---------------- Snake Game ----------------
    let snakeGame;
    let snakeContext;
    let snake = [];
    let food = {};
    let dx = 10;
    let dy = 0;
    let score = 0;
    let gameRunning = false;

    function initSnake() {
        snakeContext = $('#snake-canvas')[0].getContext('2d');
        snake = [{x: 150, y: 150}];
        createFood();
        score = 0;
        $('#snake-score').text(score);
        dx = 10;
        dy = 0;
    }

    function createFood() {
        food = {
            x: Math.floor(Math.random() * 30) * 10,
            y: Math.floor(Math.random() * 30) * 10
        };
    }

    function drawSnake() {
        snakeContext.clearRect(0, 0, 300, 300);
        
        // Draw food
        snakeContext.fillStyle = 'red';
        snakeContext.fillRect(food.x, food.y, 10, 10);
        
        // Draw snake
        snake.forEach(segment => {
            snakeContext.fillStyle = 'green';
            snakeContext.fillRect(segment.x, segment.y, 10, 10);
        });
    }

    function moveSnake() {
        if (!gameRunning) return;
        
        const head = {x: snake[0].x + dx, y: snake[0].y + dy};
        
        // Check for wall collision
        if (head.x < 0 || head.x >= 300 || head.y < 0 || head.y >= 300) {
            gameOver();
            return;
        }
        
        // Check for self collision
        for (let i = 0; i < snake.length; i++) {
            if (snake[i].x === head.x && snake[i].y === head.y) {
                gameOver();
                return;
            }
        }
        
        snake.unshift(head);
        
        // Check for food collision
        if (head.x === food.x && head.y === food.y) {
            score++;
            $('#snake-score').text(score);
            createFood();
        } else {
            snake.pop();
        }
        
        drawSnake();
    }

    function gameOver() {
        gameRunning = false;
        clearInterval(snakeGame);
        alert(`Game Over! Your score: ${score}`);
    }

    $('#snake-start').click(function() {
        if (gameRunning) return;
        
        initSnake();
        gameRunning = true;
        snakeGame = setInterval(moveSnake, 100);
    });

    $(document).keydown(function(e) {
        if (!gameRunning) return;
        
        switch(e.which) {
            case 37: // left
                if (dx !== 10) {
                    dx = -10;
                    dy = 0;
                }
                break;
            case 38: // up
                if (dy !== 10) {
                    dx = 0;
                    dy = -10;
                }
                break;
            case 39: // right
                if (dx !== -10) {
                    dx = 10;
                    dy = 0;
                }
                break;
            case 40: // down
                if (dy !== -10) {
                    dx = 0;
                    dy = 10;
                }
                break;
        }
    });

    // ---------------- Whack-a-Mole ----------------
    let moleScore = 0;
    let moleTimer;
    let moleGameInterval;
    let moleTimeLeft = 30;

    function startMoleGame() {
        moleScore = 0;
        moleTimeLeft = 30;
        $('#mole-score').text(moleScore);
        $('#mole-timer').text(moleTimeLeft);
        $('.mole').removeClass('up');
        
        // Start timer
        clearInterval(moleTimer);
        moleTimer = setInterval(function() {
            moleTimeLeft--;
            $('#mole-timer').text(moleTimeLeft);
            
            if (moleTimeLeft <= 0) {
                clearInterval(moleTimer);
                clearInterval(moleGameInterval);
                $('.mole').removeClass('up');
                alert(`Time's up! Your score: ${moleScore}`);
            }
        }, 1000);
        
        // Start mole popping
        moleGameInterval = setInterval(popRandomMole, 800);
    }

    function popRandomMole() {
        if (moleTimeLeft <= 0) return;
        
        // Hide all moles first
        $('.mole').removeClass('up');
        
        // Show a random mole
        const randomIndex = Math.floor(Math.random() * 9);
        $(`.mole-hole:eq(${randomIndex}) .mole`).addClass('up');
        
        // Hide the mole after a short time
        setTimeout(() => {
            $(`.mole-hole:eq(${randomIndex}) .mole`).removeClass('up');
        }, 600);
    }

    $(document).on('click', '.mole', function() {
        if ($(this).hasClass('up')) {
            $(this).removeClass('up');
            moleScore++;
            $('#mole-score').text(moleScore);
        }
    });

    $('#mole-start').click(startMoleGame);

    // ---------------- Typing Test ----------------
    let typingTimeLeft = 60;
    let typingTimer;
    let startTime;
    let originalText = "The quick brown fox jumps over the lazy dog. This sentence contains all the letters in the English alphabet.";
    let typedText = "";

    function startTypingTest() {
        $('#typing-text').html(originalText.split('').map(char => 
            `<span>${char}</span>`
        ).join(''));
        
        $('#typing-input').val('');
        $('#typing-input').prop('disabled', false);
        $('#typing-input').focus();
        
        typedText = "";
        typingTimeLeft = 60;
        $('#typing-timer').text(typingTimeLeft);
        $('#wpm').text('0');
        
        // Start timer
        clearInterval(typingTimer);
        typingTimer = setInterval(function() {
            typingTimeLeft--;
            $('#typing-timer').text(typingTimeLeft);
            
            if (typingTimeLeft <= 0) {
                finishTypingTest();
            }
        }, 1000);
        
        startTime = new Date().getTime();
    }

    function finishTypingTest() {
        clearInterval(typingTimer);
        $('#typing-input').prop('disabled', true);
        
        const endTime = new Date().getTime();
        const timeTaken = (endTime - startTime) / 1000 / 60; // in minutes
        const words = typedText.trim().split(/\s+/).length;
        const wpm = Math.round(words / timeTaken);
        
        $('#wpm').text(wpm);
    }

    $('#typing-input').on('input', function() {
        typedText = $(this).val();
        const originalChars = originalText.split('');
        const typedChars = typedText.split('');
        
        let html = '';
        for (let i = 0; i < originalChars.length; i++) {
            if (i < typedChars.length) {
                if (originalChars[i] === typedChars[i]) {
                    html += `<span class="correct">${originalChars[i]}</span>`;
                } else {
                    html += `<span class="incorrect">${originalChars[i]}</span>`;
                }
            } else {
                html += `<span>${originalChars[i]}</span>`;
            }
        }
        
        $('#typing-text').html(html);
        
        // Check if all text has been typed
        if (typedText === originalText) {
            finishTypingTest();
        }
    });

    $('#typing-start').click(startTypingTest);

    // ---------------- Hangman ----------------
    const hangmanWords = ['JAVASCRIPT', 'PROGRAMMING', 'DEVELOPER', 'INTERFACE', 'COMPUTER', 'KEYBOARD', 'ALGORITHM'];
    let currentWord = '';
    let guessedLetters = [];
    let wrongGuesses = 0;
    const maxWrongGuesses = 6;

    function initHangman() {
        // Select a random word
        currentWord = hangmanWords[Math.floor(Math.random() * hangmanWords.length)];
        guessedLetters = [];
        wrongGuesses = 0;
        
        // Reset hangman drawing
        $('.hangman-part').hide();
        
        // Create letter buttons
        const lettersContainer = $('#hangman-letters');
        lettersContainer.empty();
        
        for (let i = 65; i <= 90; i++) {
            const letter = String.fromCharCode(i);
            lettersContainer.append(`<button class="letter-btn" data-letter="${letter}">${letter}</button>`);
        }
        
        // Display word as underscores
        $('#hangman-word').text('_ '.repeat(currentWord.length).trim());
        $('#hangman-result').text('');
    }

    function updateWordDisplay() {
        let display = '';
        for (const char of currentWord) {
            if (guessedLetters.includes(char)) {
                display += char + ' ';
            } else {
                display += '_ ';
            }
        }
        $('#hangman-word').text(display.trim());
        
        // Check if player has won
        if (!display.includes('_')) {
            $('#hangman-result').text('You won!');
            $('.letter-btn').prop('disabled', true);
        }
    }

    function updateHangmanDrawing() {
        // Show parts based on wrong guesses
        const parts = ['.gallows', '.head', '.body', '.left-arm', '.right-arm', '.left-leg', '.right-leg'];
        $(parts[wrongGuesses]).show();
        
        // Check if player has lost
        if (wrongGuesses >= maxWrongGuesses) {
            $('#hangman-result').text(`Game Over! The word was: ${currentWord}`);
            $('.letter-btn').prop('disabled', true);
        }
    }

    $(document).on('click', '.letter-btn', function() {
        if (wrongGuesses >= maxWrongGuesses || !$('#hangman-word').text().includes('_')) {
            return;
        }
        
        const letter = $(this).data('letter');
        $(this).prop('disabled', true);
        
        if (currentWord.includes(letter)) {
            guessedLetters.push(letter);
            updateWordDisplay();
        } else {
            wrongGuesses++;
            updateHangmanDrawing();
        }
    });

    $('#hangman-restart').click(initHangman);

    // Initialize first game
    showGame('clicker-game', 'clicker');
    startClickerGame();
});