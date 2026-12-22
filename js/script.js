const filterButtons = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedCategory = button.dataset.category;

        filterButtons.forEach(function (otherButton) {
            otherButton.classList.remove("is-active");
            otherButton.setAttribute("aria-pressed", "false");
        });

        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");

        projectCards.forEach(function (card) {
            const cardCategory = card.dataset.category;
            const shouldShow = selectedCategory === "all" ||
                selectedCategory === cardCategory;

            card.hidden = !shouldShow;
        });
    });
});
