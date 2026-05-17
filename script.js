const noMessages = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Please? 🥺",
    "Pretty please? 💔",
    "do you really don't wanna?",
    "Hmph :< 😢",
    "Muheuheue.. 😈"
];

let messageIndex = 0;
let yesSize = 18;
let dodgeMode = false;

/* ---------------- BACKGROUND HEARTS ---------------- */

function spawnBackgroundHeart() {

    const heart = document.createElement("div");
    heart.innerText = "💖";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.opacity = "0.7";
    heart.style.pointerEvents = "none";
    heart.style.transition = "all 4s linear";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.top = "-50px";
        heart.style.opacity = "0";
    }, 50);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

/* repeat hearts */
setInterval(spawnBackgroundHeart, 800);

/* ---------------- RESET ---------------- */

function resetState() {

    messageIndex = 0;
    yesSize = 18;
    dodgeMode = false;

    const title = document.getElementById("title");
    const gif = document.getElementById("cat-gif");
    const buttons = document.querySelector(".buttons");

    title.innerText = "Babi.. can baobao have hug? 💕";

    gif.src =
        "https://media.tenor.com/EBV7OT7ACfwAAAAj/u-u-qua-qua-u-quaa.gif";

    buttons.innerHTML = `
        <button id="yes-btn" onclick="handleYesClick()">Yes</button>
        <button id="no-btn" onclick="handleNoClick()">No</button>
    `;
}

/* ---------------- NO BUTTON ---------------- */

function handleNoClick() {

    const noBtn = document.getElementById("no-btn");
    const yesBtn = document.getElementById("yes-btn");

    messageIndex++;

    if (messageIndex < noMessages.length) {

        noBtn.innerText = noMessages[messageIndex];

        yesSize += 10;

        yesBtn.style.fontSize = yesSize + "px";
        yesBtn.style.transition = "0.2s ease";

    } else {

        dodgeMode = true;

        document.getElementById("title").innerText =
            "Catch me if you can 😏";

        document.getElementById("cat-gif").src =
            "https://media.tenor.com/dKYlTCn0q9IAAAAi/cute-cat.gif";

        yesBtn.style.fontSize = "60px";

        noBtn.style.position = "absolute";
    }
}

/* ---------------- DODGE (DESKTOP + MOBILE) ---------------- */

function moveNoButton() {

    const noBtn = document.getElementById("no-btn");

    const padding = 60;

    const maxX =
        window.innerWidth - noBtn.offsetWidth - padding;

    const maxY =
        window.innerHeight - noBtn.offsetHeight - padding;

    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
}

/* desktop hover escape */
document.addEventListener("mousemove", function (e) {

    if (!dodgeMode) return;

    const noBtn = document.getElementById("no-btn");
    if (!noBtn) return;

    const rect = noBtn.getBoundingClientRect();

    const dx = Math.abs(e.clientX - (rect.left + rect.width / 2));
    const dy = Math.abs(e.clientY - (rect.top + rect.height / 2));

    if (dx < 120 && dy < 80) {
        moveNoButton();
    }
});

/* mobile touch escape */
document.addEventListener("touchstart", function () {

    if (!dodgeMode) return;

    moveNoButton();
});

/* ---------------- YES BUTTON ---------------- */

function burstConfetti() {

    for (let i = 0; i < 25; i++) {

        const c = document.createElement("div");
        c.innerText = "🎉";

        c.style.position = "fixed";
        c.style.left = Math.random() * window.innerWidth + "px";
        c.style.top = "50%";
        c.style.fontSize = "18px";
        c.style.transition = "all 1.5s ease";
        c.style.pointerEvents = "none";

        document.body.appendChild(c);

        setTimeout(() => {
            c.style.top = Math.random() * window.innerHeight + "px";
            c.style.opacity = "0";
        }, 50);

        setTimeout(() => c.remove(), 1500);
    }
}

function handleYesClick() {

    const title = document.getElementById("title");
    const gif = document.getElementById("cat-gif");

    if (!dodgeMode) {

        title.innerText =
            "Aww 💕 but refresh it first and try pressing No a bit more 😉";

        gif.src =
            "https://media.tenor.com/Jj6t7Q5qU4AAAAAi/cute-cat-love.gif";

        return;
    }

    title.innerText = "YAYYYYYY MWA ILYY💖";

    gif.src =
        "https://media.tenor.com/4rqK4s5H2kAAAAAi/milk-and-mocha.gif";

    burstConfetti();

    document.querySelector(".buttons").innerHTML = `
        <h2 style="color:#ff4f87;">
            HEHE :3 HAPPI MONTHSARY BABI!! i hope you liked it :> 💕
        </h2>

        <button onclick="resetState()" style="
            margin-top:15px;
            padding:12px 25px;
            border:none;
            border-radius:12px;
            background:#ff4f87;
            color:white;
            cursor:pointer;
            font-size:16px;
        ">
            Go Back
        </button>
    `;
}

/* ---------------- MUSIC ---------------- */

function toggleMusic() {

    const music = document.getElementById("bg-music");

    if (music.muted) {
        music.muted = false;
        music.play();
    } else {
        music.muted = true;
    }
}