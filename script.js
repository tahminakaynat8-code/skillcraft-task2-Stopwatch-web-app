let timer;
let miliseconds = 0;
let running = false;

function updateDisplay() {
    let hrs = Math.floor(milliseconds / 360000);
    let mins = Math.floor((milliseconds % 360000) / 6000);
    let secs = Math.floor((milliseconds % 6000)/100);
    let ms = milliseconds % 100;

    document.getElementById("display").innerText =
        String(hrs).padStart(2, '0') + ":" +
        String(mins).padStart(2, '0') + ":" +
        String(secs).padStart(2, '0') + ":" +
        String(ms).padStart(2,'0');
}

function start() {
    if (!running) {
        running = true;
        timer = setInterval(() => {
           milliseconds++;
            updateDisplay();
        }, 10);
    }
}

function pause() {
    running = false;
    clearInterval(timer);
}

function reset() {
    running = false;
    clearInterval(timer);
    milliseconds = 0;
    updateDisplay();
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    let lapTime = document.getElementById("display").innerText;
    let li = document.createElement("li");
    li.innerText = "Lap: " + lapTime;
    document.getElementById("laps").appendChild(li);
}