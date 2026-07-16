const lines = document.querySelectorAll(".line");

lines.forEach((line, index) => {
    setTimeout(() => {
        line.classList.add("show");
    }, index * 2000);
});

const envelope = document.getElementById("envelopeLink");
if (envelope) {
envelope.addEventListener("click", function (e) {

    e.preventDefault();

    envelope.classList.add("open");

    setTimeout(() => {

        window.location.href = "message.html";

    }, 1200);

});
}

const questionBtn = document.getElementById("questionBtn");

const questionBox = document.getElementById("questionBox");

questionBtn.addEventListener("click", function () {

    questionBtn.style.display = "none";

    questionBox.style.display = "block";

});

const noMessage = document.getElementById("noMessage");

const noBtn = document.getElementById("noBtn");

const yesBtn = document.getElementById("yesBtn");
const loveMessage = document.getElementById("loveMessage");

const noRect = noBtn.getBoundingClientRect();

if (noBtn) {

    noBtn.addEventListener("mouseenter", function () {

        const btnWidth = noBtn.offsetWidth;

        const btnHeight = noBtn.offsetHeight;

        const yesRect = yesBtn.getBoundingClientRect();

        const noRect = noBtn.getBoundingClientRect();

        let x, y;

        let overlap;

        do {

            x = Math.random() * (window.innerWidth - btnWidth);

            y = Math.random() * (window.innerHeight - btnHeight);

            overlap =

                x < yesRect.right &&

                x + btnWidth > yesRect.left &&

                y < yesRect.bottom &&

                y + btnHeight > yesRect.top;

        } while (overlap);

       noMessage.style.display = "block";

noMessage.style.position = "fixed";

noMessage.style.left = noRect.left + "px";

noMessage.style.top = (noRect.top - 45) + "px";

setTimeout(function () {

    noMessage.style.display = "none";

    noBtn.style.position = "fixed";

    noBtn.style.left = x + "px";

    noBtn.style.top = y + "px";

}, 600);

    });

}

if (yesBtn) {

    yesBtn.addEventListener("click", function () {

        loveMessage.style.display = "block";

        document.querySelector(".buttons").style.display = "none";

        confetti({

            particleCount: 250,

            spread: 120,

            origin: { y: 0.6 }

        });

    });

}