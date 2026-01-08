// Initial interval in seconds
let interval = 300;

const notification = document.getElementById('notification');
const intervalDisplay = document.getElementById('intervalDisplay');

function showNotification() {
    notification.style.display = 'block';
}

function hideNotification() {
    notification.style.display = 'none';
}

function updateIntervalDisplay() {
    intervalDisplay.textContent = `Next notification in ${Math.ceil(interval / 60)} minutes.`;
}

function scheduleNotification() {
    setTimeout(() => {
        showNotification();
    }, interval * 1000);
}

document.getElementById('yesBtn').addEventListener('click', () => {
    interval = Math.ceil(interval * 1.25); // increase by 25%
    hideNotification();
    updateIntervalDisplay();
    scheduleNotification();
});

document.getElementById('noBtn').addEventListener('click', () => {
    interval = Math.max(Math.ceil(interval * 0.75), 60); // decrease by 25%, min 1 min
    hideNotification();
    updateIntervalDisplay();
    scheduleNotification();
});

// Start first timer
updateIntervalDisplay();
scheduleNotification();
