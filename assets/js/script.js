$(document).ready(function(){

    // Show/Hide Games
    $('.game-section').hide();
    $('#clicker-game-btn').click(function(){
        $('.game-section').hide();
        $('#clicker-game').show();
        startClickerGame();
    });
    $('#color-game-btn').click(function(){
        $('.game-section').hide();
        $('#color-game').show();
    });
    $('#guess-game-btn').click(function(){
        $('.game-section').hide();
        $('#guess-game').show();
        startGuessGame();
    });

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
        clickScore++;
        $('#click-score').text(clickScore);
    });

    // ---------------- Color Change Game ----------------
    const colors = ["red", "blue", "green", "yellow", "purple", "orange", "pink"];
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
        if(guess === targetNumber){
            $('#guess-result').text("🎉 Correct! You guessed the number.");
        } else if(guess < targetNumber){
            $('#guess-result').text("⬆ Try higher!");
        } else {
            $('#guess-result').text("⬇ Try lower!");
        }
    });

});
