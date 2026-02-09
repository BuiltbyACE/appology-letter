let notYetCount = 0;
let yesScale = 1;
const MAX_NOT_YET_CLICKS = 3;
const SHOW_MORE_TIME_AT = 5;

function nextScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => {
        s.classList.remove('active');
    });

    setTimeout(() => {
        const next = document.getElementById(screenId);
        next.classList.add('active');
    }, 100);
}

function handleNotYet() {
    notYetCount++;
    
    // Scale Yes button
    yesScale += 0.4;
    const yesBtn = document.getElementById('yesBtn');
    yesBtn.style.transform = `scale(${yesScale})`;
    
    // Show "I need more time" after some clicks
    if (notYetCount >= SHOW_MORE_TIME_AT) {
        document.getElementById('moreTimeBtn').classList.remove('hidden');
    }

    // Start evading after 3 clicks
    if (notYetCount >= MAX_NOT_YET_CLICKS) {
        moveButton();
    }
}

function moveButton() {
    const btn = document.getElementById('notYetBtn');
    const container = document.querySelector('.button-group');
    
    // Calculate boundaries (staying within or near the container/viewport)
    const padding = 20;
    const maxX = window.innerWidth - btn.offsetWidth - padding;
    const maxY = window.innerHeight - btn.offsetHeight - padding;
    
    // Random position
    const randomX = Math.max(padding, Math.min(Math.random() * maxX, maxX));
    const randomY = Math.max(padding, Math.min(Math.random() * maxY, maxY));
    
    btn.style.position = 'fixed';
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
    btn.style.transition = 'all 0.4s ease';
}

function finish(outcome) {
    if (outcome === 'yes') {
        nextScreen('success');
        createHearts();
        playSuccessSong();
    } else if (outcome === 'moreTime') {
        stopSuccessSong();
        nextScreen('space');
    }
}

function playSuccessSong() {
    const audio = document.getElementById('successSong');
    if (!audio) return;

    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
            // Autoplay can be blocked in some browsers; user can tap again if needed.
        });
    }
}

function stopSuccessSong() {
    const audio = document.getElementById('successSong');
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
}

function createHearts() {
    const container = document.querySelector('.hearts');
    const heartEmojis = ['❤️', '💖', '💕', '🌸', '✨'];
    
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            container.appendChild(heart);
            
            // Cleanup
            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }
}

// Optional: Add hover evasion too after 3 clicks
document.getElementById('notYetBtn').addEventListener('mouseover', () => {
    if (notYetCount >= MAX_NOT_YET_CLICKS) {
        moveButton();
    }
});
