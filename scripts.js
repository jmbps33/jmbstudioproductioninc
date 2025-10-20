// JMB Studio Production Scripts

document.addEventListener('DOMContentLoaded', () => {
    console.log('JMB Studio Production loaded successfully.');
    startChristmasCountdown();
});

// Christmas Countdown
function startChristmasCountdown() {
    const countdownDate = new Date('December 25, 2025 00:00:00').getTime();
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById('countdownTimer').innerHTML = "🎉 Merry Christmas!";
            return;
        }

        document.getElementById('days').textContent = Math.floor(distance / (1000 * 60 * 60 * 24));
        document.getElementById('hours').textContent = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById('minutes').textContent = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById('seconds').textContent = Math.floor((distance % (1000 * 60)) / 1000);
    }, 1000);
}

// Section Toggle
function showSection(sectionId) {
    document.querySelectorAll('.section-content').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}
