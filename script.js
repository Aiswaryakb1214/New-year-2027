
// CHANGE BETWEEN PAGES


function showPage(pageId) {

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document.getElementById(pageId).classList.add('active');

    window.scrollTo(0, 0);

    if (pageId === 'final') {
        startFireworks();
    } else {
        stopFireworks();
    }

}


// ENVELOPE OPENING


function openLetter() {

    const envelope = document.getElementById('envelopeBox');

    const button = document.getElementById('finishReadingBtn');

    envelope.classList.toggle('open');

    const isOpen = envelope.classList.contains('open');

    document.getElementById('envelopeHint').innerText =
        isOpen
        ? 'Your letter is waiting for you ❤️'
        : 'Tap the envelope to open 💗';

    // Show button only when envelope is open
    if (isOpen) {
        button.classList.remove('hidden');
    } else {
        button.classList.add('hidden');
    }

}



// LOVE REASONS

const reasons = [
    "Your smile makes my day better. ❤️",
    "I love the way you make me laugh. 🥰",
    "You make ordinary moments special. 💗",
    "Because being with you feels like home. 💕"
];

function showReason(index) {
    document.getElementById('reasonText').innerText =
        reasons[index];
}


// GIFT BOXES

// ROMANTIC GIFT BOXES

const gifts = [

    "🤗 A BIG HUG! Sending you the warmest hug for 2027! Imagine I'm right there, holding you close. No distance can change how much I love you. ❤️",

    "💋 UNLIMITED KISSES! 1000 kisses for my favourite human! One for every time I wish I could be with you right now! 😘",

    "❤️ MY PROMISE! I promise to keep choosing you, supporting your dreams, laughing with you, fighting with you sometimes 😂 and creating beautiful memories together. Here's to us, Manu! ❤️"

];

let openedGifts = [];

function openGift(index, element) {

    if (openedGifts.includes(index)) {
        return;
    }

    openedGifts.push(index);

    element.classList.add('opened');

    const message = document.getElementById('giftMessage');

    message.innerHTML = `
        <h3>${index === 0 ? 'A Warm Hug For You 🤗' :
              index === 1 ? 'A Thousand Kisses 💋' :
              'A Promise From My Heart ❤️'}</h3>

        <p>${gifts[index]}</p>
    `;

    message.classList.add('show');

    if (openedGifts.length === 3) {

        message.innerHTML += `
            <div class="all-gifts-message">
                <h2>You Opened All My Little Surprises! 🥹❤️</h2>
                <p>
                    But the biggest gift is YOU, Manu!
                    Thank you for being my favourite person.
                    Here's to endless love and beautiful memories together! 💗
                </p>
                <h3>LOVE YOU FOREVER! 😘</h3>
            </div>
        `;
    }
}


// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement('span');

    heart.className = 'heart';

    heart.innerHTML = '❤️';

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.fontSize =
        (15 + Math.random() * 20) + 'px';

    document.getElementById('hearts').appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 600);


// FIREWORKS ANIMATION

let fireworksAnimation;
let fireworksActive = false;
let particles = [];
let lastBurst = 0;

function startFireworks() {

    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    fireworksActive = true;
    particles = [];
    lastBurst = 0;

    function createBurst() {

        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.65;

        const colors = [
            '#ff3d75',
            '#ffd700',
            '#ff8fab',
            '#ffffff'
        ];

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        for (let i = 0; i < 65; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;

            particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                alpha: 1,
                color: color,
                size: Math.random() * 3 + 1

            });
        }
    }

    function animate(time) {

        if (!fireworksActive) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (time - lastBurst > 850) {
            createBurst();
            lastBurst = time;
        }

        particles.forEach((particle, index) => {

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += 0.025;
            particle.alpha -= 0.012;

            ctx.globalAlpha = Math.max(0, particle.alpha);

            ctx.fillStyle = particle.color;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

            if (particle.alpha <= 0) {
                particles.splice(index, 1);
            }

        });

        ctx.globalAlpha = 1;

        fireworksAnimation = requestAnimationFrame(animate);
    }

    cancelAnimationFrame(fireworksAnimation);

    fireworksAnimation = requestAnimationFrame(animate);
}


function stopFireworks() {

    fireworksActive = false;

    cancelAnimationFrame(fireworksAnimation);

    const canvas = document.getElementById('fireworksCanvas');

    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);
}


// RESIZE FIREWORKS CANVAS

window.addEventListener('resize', () => {

    const canvas = document.getElementById('fireworksCanvas');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});




