const menuButton = document.getElementById("menu-button");
const menuListItem = document.getElementById("menu-item");
const cardMessage = document.getElementById("cardMessage");
const cardMessageContainer = document.getElementById("cardMessageContainer");

function onClickMenuButton() {
    // Example: toggle display
    if (menuListItem.style.display === "block") {
        menuListItem.style.display = "none";
    } else {
        menuListItem.style.display = "block";
    }
}

function onClickMessage(){
    if (cardMessageContainer.style.display === "block") {
        cardMessageContainer.style.display = "none";
    } else {
        cardMessageContainer.style.display = "block";
    }
}

menuButton.addEventListener("click", onClickMenuButton);
cardMessage.addEventListener("click", onClickMessage);