 // Ждем загрузку страницы
window.addEventListener('load', function() {
    // Убираем экран загрузки через 2 секунды
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 2000);
});

// 1. ЧАСТИЦЫ (летающие звездочки)
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];

function initParticles() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 10 + 5,
            speedX: (Math.random() - 0.5) * 1,
            speedY: (Math.random() - 0.5) * 1,
            emoji: ['⭐', '⚡', '🦸', '🎂', '💥'][Math.floor(Math.random() * 5)]
        });
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, width, height);
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    particles.forEach(p => {
        ctx.fillStyle = '#ffcc00';
        ctx.shadowColor = '#ff0000';
        ctx.shadowBlur = 15;
        ctx.fillText(p.emoji, p.x, p.y);
        
        p.x += p.speedX;
        p.y += p.speedY;
        
        // Границы
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
    });
    
    requestAnimationFrame(drawParticles);
}

window.addEventListener('resize', () => {
    initParticles();
});

initParticles();
drawParticles();

// 2. СЧЕТЧИК СИЛЫ
let power = 5;
const powerFill = document.getElementById('power-fill');
const powerLevelSpan = document.getElementById('power-level');
const powerBtn = document.getElementById('power-btn');

powerBtn.addEventListener('click', function() {
    power = power + 1;
    if (power > 10) power = 0;
    powerFill.style.width = (power * 10) + '%';
    powerLevelSpan.textContent = power;
    
    document.body.style.backgroundColor = '#ffcc00';
    setTimeout(() => {
        document.body.style.backgroundColor = '';
    }, 200);
});

// 3. ЦИТАТЫ ГЕРОЕВ
const quotes = [
    '"Ты не просто папа, ты Бэтмен, Супермен и Железный человек в одном лице!"',
    '"Твоя сила — в твоем добром сердце. С днем рождения, герой!"',
    '"Даже Тор позавидует твоему молоту (терпению)!"',
    '"Секретное оружие: твоя улыбка и наши объятия!"',
    '"Легенда гласит, что ты можешь починить всё, даже сломанный день!"',
    '"С днем рождения, Папа! Твой геройский уровень: бесконечность!"',
    '"Ты единственный супергерой, который умеет жарить лучшие блины!"'
];

document.getElementById('new-quote').addEventListener('click', function() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById('quote-text').textContent = quotes[randomIndex];
});

// 4. ФЕЙЕРВЕРК
document.getElementById('fireworks-btn').addEventListener('click', function() {
    for (let i = 0; i < 30; i++) {
        createFirework();
    }
    alert('💥 БАБАХ! САЛЮТ В ЧЕСТЬ СУПЕР-ПАПЫ! 💥');
});

function createFirework() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffcc00', '#ff00ff'];
    const div = document.createElement('div');
    div.style.position = 'fixed';
    div.style.left = Math.random() * 100 + '%';
    div.style.top = Math.random() * 100 + '%';
    div.style.fontSize = (Math.random() * 50 + 30) + 'px';
    div.style.zIndex = 9999;
    div.style.pointerEvents = 'none';
    div.style.animation = 'float 2s ease-out forwards';
    div.innerHTML = ['🎉', '✨', '💥', '⭐', '🎂', '🦸'][Math.floor(Math.random() * 6)];
    div.style.color = colors[Math.floor(Math.random() * colors.length)];
    div.style.textShadow = '0 0 20px white';
    document.body.appendChild(div);
    
    setTimeout(() => {
        div.remove();
    }, 2000);
}

// 5. МУЗЫКА - ТВОЯ МЕЛОДИЯ
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('toggleMusic');

// Создаем аудио элемент с твоей музыкой
const musicSource = document.createElement('source');
musicSource.src = 'white_records-dark-gladiator-cinematic-background-music-for-video-stories-short-2-491540.mp3';
musicSource.type = 'audio/mpeg';

// Очищаем старые source и добавляем новый
while (music.firstChild) {
    music.removeChild(music.firstChild);
}
music.appendChild(musicSource);
music.load(); // Перезагружаем аудио с новым источником

// Обработчик ошибок
music.addEventListener('error', function(e) {
    console.log('Ошибка загрузки музыки:', e);
    musicBtn.textContent = '❌ ФАЙЛ НЕ НАЙДЕН';
    musicBtn.style.background = '#ff0000';
});

// Обработчик успешной загрузки
music.addEventListener('canplaythrough', function() {
    console.log('Музыка загружена и готова к воспроизведению!');
    musicBtn.textContent = '🔊 ВКЛЮЧИТЬ ГИМН ГЕРОЕВ';
    musicBtn.style.background = '#ffcc00';
});

musicBtn.addEventListener('click', function() {
    if (music.paused) {
        // Пробуем включить
        let playPromise = music.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicBtn.textContent = '🔇 ВЫКЛЮЧИТЬ МУЗЫКУ';
                musicBtn.style.background = '#00ff00';
            }).catch(error => {
                console.log('Ошибка:', error);
                musicBtn.textContent = '❌ НЕЛЬЗЯ ВКЛЮЧИТЬ';
                alert('Нажми куда-нибудь на страницу сначала, потом на кнопку музыки! (Браузеры блокируют автовоспроизведение)');
            });
        }
    } else {
        music.pause();
        musicBtn.textContent = '🔊 ВКЛЮЧИТЬ ГИМН ГЕРОЕВ';
        musicBtn.style.background = '#ffcc00';
    }
});

// Эффект на заголовок
const title = document.querySelector('h1');
title.addEventListener('mouseenter', () => {
    title.style.transform = 'scale(1.1) rotate(0deg)';
});
title.addEventListener('mouseleave', () => {
    title.style.transform = 'rotate(-2deg)';
});

console.log('Сайт супер-героя активирован! Музыка: Dark Gladiator');