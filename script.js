// ==========================================
// STEP 4.4: Service Worker Registration
// ==========================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('App Ready'))
            .catch(err => console.log('SW Error', err));
    });
}

// Elements
const startBtn = document.getElementById('startBtn');
const targetInput = document.getElementById('targetInput');
const breakInput = document.getElementById('breakInput');
const targetText = document.getElementById('targetText');
const remindStatus = document.getElementById('remindStatus');
const waterSound = document.getElementById('waterSound');

let timer;

// ==========================================
// STEP 5: LOAD DATA (Jab App Khule)
// ==========================================
window.onload = () => {
    const savedTarget = localStorage.getItem('waterTarget');
    const savedBreak = localStorage.getItem('waterBreak');

    if (savedTarget) {
        targetText.innerText = `Target: ${savedTarget}L`;
        targetInput.value = savedTarget;
    }
    if (savedBreak) {
        breakInput.value = savedBreak;
    }
};

// Notification Permission
if ("Notification" in window) {
    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }
}

// Button Click
startBtn.addEventListener('click', () => {
    const target = targetInput.value;
    const minutes = breakInput.value;

    if (target === '' || minutes === '') {
        alert("Bhai, target aur time toh bhar de!");
        return;
    }

    // ==========================================
    // STEP 5: SAVE DATA (Browser Memory me)
    // ==========================================
    localStorage.setItem('waterTarget', target);
    localStorage.setItem('waterBreak', minutes);

    targetText.innerText = `Target: ${target}L`;
    remindStatus.innerText = `Timer Active ⏰`;
    
    if (timer) clearInterval(timer);
    const intervalTime = minutes * 60 * 1000;
    alert(`Setting saved! Har ${minutes} min me reminder aayega.`);

    timer = setInterval(() => {
        showReminder();
    }, intervalTime);
});

function showReminder() {
    waterSound.play().catch(e => console.log("Audio error"));
    if (Notification.permission === "granted") {
        new Notification("💧 Paani Pi Lo Bhai!", {
            body: "Time to hydrate!",
            icon: "https://cdn-icons-png.flaticon.com/512/3105/3105807.png"
        });
    }
    if (navigator.vibrate) navigator.vibrate([300, 100, 300]);
    alert("💧 Drink Water Reminder! 💧");
}