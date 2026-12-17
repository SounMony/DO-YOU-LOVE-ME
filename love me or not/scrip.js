const noBtn = document.getElementById('no');
const yesBtn = document.getElementById('yes');

const sadSound = new Audio('music/cry.mp3'); 

const happySound = new Audio('music/happy.mp3');


sadSound.load();
happySound.load();

function moveButton() {
    happySound.pause();
    happySound.currentTime = 0;

    sadSound.currentTime = 0; 
    sadSound.play().catch(e => console.log("Audio play blocked"));

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.floor(Math.random() * Math.max(0, maxX));
    const randomY = Math.floor(Math.random() * Math.max(0, maxY));

    noBtn.style.position = 'fixed'; 
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

noBtn.addEventListener('mousedown', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); 
    moveButton();
});

// "YES" Logic - បានកែប្រែឱ្យឮសំឡេងសិន ទើបទៅទំព័រ 2nd.html
yesBtn.addEventListener('click', () => {
    sadSound.pause();
    sadSound.currentTime = 0; 
    
    happySound.currentTime = 0;
    happySound.play().catch(e => console.log("Playback failed"));

    yesBtn.innerHTML = "YAY! ❤️";
    yesBtn.style.pointerEvents = 'none'; 
    noBtn.style.display = 'none';

    // រង់ចាំ ១.៥ វិនាទី (1500ms) សិន ទើបបើកទៅទំព័រ 2nd.html
    setTimeout(() => {
        window.location.href = '2nd.html';
    }, 1500);
});
