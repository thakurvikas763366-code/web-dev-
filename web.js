let inputBox = document.getElementById("nameInput");
let showName = document.getElementById("displayName");

inputBox.onkeyup = function () {
    showName.innerHTML = inputBox.value;
};