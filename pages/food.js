let selectedFood = "";

const foodCards =
document.querySelectorAll(
    ".food-card"
);

foodCards.forEach(card => {

    card.addEventListener(
        "click",
        () => {

            foodCards.forEach(c =>
                c.classList.remove(
                    "selected"
                )
            );

            card.classList.add(
                "selected"
            );

            selectedFood =
            card.dataset.food;

        }
    );

});

function finishSelection(){

    if(!selectedFood){

        alert(
            "Choose some food 😋"
        );

        return;

    }

    localStorage.setItem(
        "selectedFood",
        selectedFood
    );

    window.location.href =
    "success.html";

}