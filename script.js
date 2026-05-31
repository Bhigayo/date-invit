const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const params = new URLSearchParams(
    window.location.search
);

const recipientName =
params.get("name");

if(recipientName){

    const greeting =
    document.getElementById(
        "personalGreeting"
    );

    if(greeting){

        greeting.textContent =
        `Hey ${recipientName} 💌`;

    }

    localStorage.setItem(
        "recipientName",
        recipientName
    );

}

let escapeCount = 0;

const messages = [

    "Nice try 😏",
    "You almost got me 😂",
    "Persistence is impressive 😭",
    "The answer is obviously yes 😌",
    "This button deserves a break 😔",
    "Why are you chasing me? 🏃",
    "Just click YES already 💖"

];

if(noBtn){

    noBtn.addEventListener(
        "mouseover",
        () => {

            const x =
            Math.random() * 300;

            const y =
            Math.random() * 150;

            noBtn.style.left =
            `${x}px`;

            noBtn.style.top =
            `${y}px`;

            if(
                escapeCount <
                messages.length
            ){

                document
                .getElementById(
                    "message"
                )
                .textContent =
                messages[
                    escapeCount
                ];

            }

            escapeCount++;

            const currentSize =
            parseFloat(

                window
                .getComputedStyle(
                    yesBtn
                )
                .fontSize

            );

            yesBtn.style.fontSize =
            (currentSize + 2)
            + "px";

        }
    );

}

if(yesBtn){

    yesBtn.addEventListener(
        "click",
        () => {

            const input =
            document.getElementById(
                "nameInput"
            );

            if(
                input &&
                input.value.trim()
            ){

                localStorage.setItem(
                    "recipientName",
                    input.value.trim()
                );

            }

            confetti({

                particleCount: 150,

                spread: 100

            });

            setTimeout(() => {

                window.location.href =
                "pages/date.html";

            }, 1200);

        }
    );

}