document.addEventListener("DOMContentLoaded", function () {
    const starContainer = document.createElement("div");
    starContainer.id = "star-bg";
    document.body.appendChild(starContainer);

    function createStars() {
        const starCount = 50; 
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement("div");
            star.classList.add("bg-star");
            
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            
            const size = Math.random() * 10 + 4; 
            const duration = Math.random() * 4 + 2;
            const delay = Math.random() * 5;

            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${delay}s`;

            starContainer.appendChild(star);
        }
    }
    
    createStars();

    let timerInterval;
    let timeLeft = 25 * 60;
    let isRunning = false;

    const displayElement = document.querySelector(".timer-display");
    const startBtn = document.querySelector(".start");
    const stopBtn = document.querySelector(".stop");

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        displayElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }

    function startTimer() {
        if (isRunning) return;
        
        isRunning = true;
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                alert("Time's up!");
            }
        }, 1000);
    }

    function stopTimer() {
        clearInterval(timerInterval);
        isRunning = false;
    }

    if(startBtn && stopBtn) {
        startBtn.addEventListener("click", startTimer);
        stopBtn.addEventListener("click", stopTimer);
    }

    updateDisplay();
});