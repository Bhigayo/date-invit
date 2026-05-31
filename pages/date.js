let selectedTime = "";

flatpickr("#datePicker", {

    minDate: "today",

    dateFormat: "F j, Y"

});

const cards =
document.querySelectorAll(".time-card");

cards.forEach(card => {

    card.addEventListener(
        "click",
        () => {

            cards.forEach(c =>
                c.classList.remove(
                    "selected"
                )
            );

            card.classList.add(
                "selected"
            );

            selectedTime =
            card.dataset.time;

        }
    );

});

function nextPage(){

    const selectedDate =
    document.getElementById(
        "datePicker"
    ).value;

    if(
        !selectedDate ||
        !selectedTime
    ){

        alert(
            "Please choose a date and time 😊"
        );

        return;

    }

    localStorage.setItem(
        "selectedDate",
        selectedDate
    );

    localStorage.setItem(
        "selectedTime",
        selectedTime
    );

    window.location.href =
    "food.html";

}
