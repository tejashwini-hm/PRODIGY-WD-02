// Ensure DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    let seconds = 0;
    let minutes = 0;
    let hours = 0;
    let timer = null;
    let isRunning = false;

    const display = document.getElementById("display");
    const lapsContainer = document.getElementById("laps");

    const startBtn = document.getElementById("start");
    const pauseBtn = document.getElementById("pause");
    const resumeBtn = document.getElementById("resume");
    const resetBtn = document.getElementById("reset");
    const lapBtn = document.getElementById("lap");

    // Create AudioContext only once
    let audioContext = null;

    function initAudio() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // Clean Click Sound
    function playClickSound() {
        if (!audioContext) return;

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = 500;

        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.15
        );

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.15);
    }

    // Subtle Tick Sound
    function playTickSound() {
        if (!audioContext) return;

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.type = "triangle";
        oscillator.frequency.value = 900;

        gainNode.gain.setValueAtTime(0.04, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.08
        );

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.08);
    }

    function updateDisplay() {
        let h = hours < 10 ? "0" + hours : hours;
        let m = minutes < 10 ? "0" + minutes : minutes;
        let s = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = `${h}:${m}:${s}`;
    }

    function stopwatch() {
        seconds++;

        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes >= 60) {
            minutes = 0;
            hours++;
        }

        playTickSound();
        updateDisplay();
    }

    startBtn.addEventListener("click", function () {
        initAudio(); // initialize audio on user interaction
        playClickSound();

        if (!isRunning) {
            timer = setInterval(stopwatch, 1000);
            isRunning = true;

            startBtn.style.display = "none";
            pauseBtn.style.display = "inline-block";
        }
    });

    pauseBtn.addEventListener("click", function () {
        playClickSound();
        clearInterval(timer);
        isRunning = false;

        pauseBtn.style.display = "none";
        resumeBtn.style.display = "inline-block";
    });

    resumeBtn.addEventListener("click", function () {
        playClickSound();

        if (!isRunning) {
            timer = setInterval(stopwatch, 1000);
            isRunning = true;

            resumeBtn.style.display = "none";
            pauseBtn.style.display = "inline-block";
        }
    });

    resetBtn.addEventListener("click", function () {
        playClickSound();
        clearInterval(timer);
        isRunning = false;

        seconds = 0;
        minutes = 0;
        hours = 0;

        updateDisplay();
        lapsContainer.innerHTML = "";

        startBtn.style.display = "inline-block";
        pauseBtn.style.display = "none";
        resumeBtn.style.display = "none";
    });

    lapBtn.addEventListener("click", function () {
        if (isRunning) {
            playClickSound();
            const li = document.createElement("li");
            li.textContent = `Lap ${lapsContainer.children.length + 1} - ${display.textContent}`;
            lapsContainer.appendChild(li);
        }
    });

    updateDisplay();
});