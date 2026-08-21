/* ======================================
   MORNING PAGE
====================================== */

const morningButton = document.getElementById("morningButton");
const morningMessage = document.getElementById("morningMessage");
const finalButton = document.getElementById("finalButton");


if (morningButton && morningMessage) {

    morningButton.addEventListener("click", () => {

        morningMessage.style.display = "block";

        setTimeout(() => {
            morningMessage.style.opacity = "1";
            morningMessage.style.transform = "translateY(0)";
        }, 50);

        setTimeout(() => {
            document.querySelectorAll(".message-line").forEach(line => {
                line.style.width = "80px";
            });
        }, 300);

        morningButton.style.display = "none";

        if (finalButton) {
            setTimeout(() => {
                finalButton.style.display = "inline-block";
            }, 1400);
        }

    });

}


/* ======================================
   BACKGROUND MUSIC
====================================== */

const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {

    backgroundMusic.volume = 0.04;

    window.addEventListener("load", () => {

        backgroundMusic.play().catch(() => {
            console.log("Autoplay was blocked by the browser.");
        });

    });

}


const finalAudio = document.getElementById("finalAudio");

if (finalAudio) {
    finalAudio.volume = 1.0;
}


/* ======================================
   TYPEWRITER
====================================== */

const typewriterTexts =
    document.querySelectorAll(".typewriter-text");

let currentText = 0;


function typeParagraph(element, callback) {

    const text = element.textContent.trim();

    element.textContent = "";
    element.style.visibility = "visible";

    let index = 0;


    function type() {

        if (index < text.length) {

            element.textContent += text.charAt(index);

            index++;

            setTimeout(type, 45);

        } else {

            setTimeout(callback, 700);

        }

    }

    type();
}


function startTypewriter() {

    if (currentText >= typewriterTexts.length) {
        return;
    }

    typeParagraph(
        typewriterTexts[currentText],
        () => {

            currentText++;

            startTypewriter();

        }
    );

}


if (typewriterTexts.length > 0) {

    window.addEventListener("load", () => {
        startTypewriter();
    });

}


/* ======================================
   FINAL PAGE BUTTON
====================================== */

if (finalButton) {

    finalButton.addEventListener("click", () => {

        window.location.href = "final.html";

    });

}


/* ======================================
   FINAL PAGE — INDEPENDENT TEXT
====================================== */

const finalMessage =
    document.getElementById("finalMessage");


if (finalMessage) {

    const messages = [

        "I just wanted you to know that you mean so much to me. ❤️",

        "Jana karibu nikukufie tena.🤭",

        "So I decided to tell you of how beautiful you are. 🌹",

        "Najua unachukia kusoma vitu refu, lakini unaeza kataa yangu kweli. 🥺❤️",

        "Thank you beautiful, you put a smile on my face.😘",

        "Have a lovely morning, Honeypie. ❤️"

    ];


    let messageIndex = 0;


    setInterval(() => {

        finalMessage.style.opacity = "0";
        finalMessage.style.transform = "translateY(12px)";


        setTimeout(() => {

            messageIndex++;

            if (messageIndex >= messages.length) {
                messageIndex = 0;
            }

            finalMessage.textContent =
                messages[messageIndex];

            finalMessage.style.opacity = "1";
            finalMessage.style.transform = "translateY(0)";

        }, 800);

    }, 5000);

}


