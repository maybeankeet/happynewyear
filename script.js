
const message = `As this beautiful new year begins, I hope life surprises you in the most wonderful ways.

I hope you wake up with a peaceful heart, find happiness in the smallest things, and discover beauty even in ordinary moments.

May every silent wish find its way into reality.

May the difficult days make you stronger, the beautiful days make you grateful, and every new experience bring something meaningful into your life.

I hope you never lose the sparkle in your eyes, the kindness in your heart, or the courage to chase everything you've ever dreamed of.

You deserve moments that make you smile without a reason, memories that stay forever, and happiness that feels like home.

No matter what this year brings, I hope it brings you closer to the life you've always imagined.

Here's to 365 fresh pages, endless possibilities, and a thousand beautiful reasons to smile.

Happy New Year 2027. ♡`;

let typingTimer;

function startTyping() {
    clearInterval(typingTimer);

    const element = document.getElementById("typedText");
    element.textContent = "";

    let i = 0;

    typingTimer = setInterval(() => {
        element.textContent += message.charAt(i);
        i++;

        if (i >= message.length) {
            clearInterval(typingTimer);
        }
    }, 35);
}

// Automatic typing when page loads
window.addEventListener("load", () => {
    startTyping();
});

// Smooth scrolling
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// Stars background
const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.innerHTML = ["♡", "💗", "✧", "💙"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = Math.random() * 20 + 12 + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 700);

// Envelope interaction
function openEnvelope() {
    const envelope = document.querySelector(".envelope");
    const secret = document.getElementById("secretMessage");

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        setTimeout(() => {
            secret.classList.add("show");
            secret.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 500);
    } else {
        secret.classList.remove("show");
    }
}

// Music
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

async function toggleMusic() {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ Music ON";
        } catch (error) {
            musicBtn.textContent = "♫ Add music.mp3";
        }
    } else {
        music.pause();
        musicBtn.textContent = "♫ Music OFF";
    }
}

// Final surprise
function celebrate() {
    const message = document.getElementById("finalMessage");

    message.innerHTML =
        "Some beautiful things are simply meant to be felt. ♡";

    for (let i = 0; i < 45; i++) {
        setTimeout(createHeart, i * 80);
    }

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
