const ui = {
    selectOption:   document.querySelector("#selectOption"),
    arrowElement:   document.querySelector("#arrowElement"),
    dropdownMenu:   document.querySelector("#dropdown-menu"),
    dropdownItem:   document.querySelectorAll(".dropdown-item"),
    btnText:        document.querySelector("#btnText")
};

let dropdownOpen = false;

ui.selectOption.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDropdown();
});

window.addEventListener("click", () => {
    if (dropdownOpen) toggleDropdown(false);
});

function toggleDropdown (forceState) {
    if (typeof forceState === "boolean") {
        dropdownOpen = forceState
    } else {
        dropdownOpen = !dropdownOpen
    }

    ui.dropdownMenu.style.display = dropdownOpen ? "block" : "none";
    ui.arrowElement.style.transform = dropdownOpen ? "rotate(0deg)" : "rotate(-90deg)";
};

ui.dropdownItem.forEach(item => {
    item.addEventListener("click", (e) => {
        ui.btnText.textContent = e.target.textContent;
        toggleDropdown(false)
    })
});