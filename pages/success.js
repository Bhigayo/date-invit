const selectedDate =
localStorage.getItem(
    "selectedDate"
);

const selectedTime =
localStorage.getItem(
    "selectedTime"
);

const selectedFood =
localStorage.getItem(
    "selectedFood"
);

const recipientName =
localStorage.getItem(
    "recipientName"
);

document.getElementById(
    "date"
).textContent =
selectedDate || "TBD";

document.getElementById(
    "time"
).textContent =
selectedTime || "TBD";

document.getElementById(
    "food"
).textContent =
selectedFood || "TBD";

if(recipientName){

    document.getElementById(
        "successTitle"
    ).textContent =
    `Glad you didn't say no, ${recipientName} 😌`;

}

function saveCard(){

    const card =
    document.getElementById(
        "captureCard"
    );

    html2canvas(card)
    .then(canvas => {

        const link =
        document.createElement(
            "a"
        );

        link.download =
        "our-date.png";

        link.href =
        canvas.toDataURL(
            "image/png"
        );

        link.click();

    });

}
function createHeart(){

    const heart =
    document.createElement("div");

    heart.innerHTML = "💖";

    heart.classList.add(
        "floating-heart"
    );

    heart.style.left =
    Math.random() * 100 + "vw";

    document.body.appendChild(
        heart
    );

    setTimeout(() => {

        heart.remove();

    }, 5000);

}

setInterval(
    createHeart,
    800
);
const messages = [

    "Glad you didn't say no",

    "Excellent decision",

    "The NO button tried its best",

    "Mission Accomplished",

    "Date secured"

];

const randomMessage =

messages[
Math.floor(
Math.random() *
messages.length
)
];

document.getElementById(
    "successTitle"
).textContent =

`${randomMessage}, ${recipientName} 😌`;