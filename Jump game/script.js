const character = document.getElementById("character");
const block = document.getElementById("block");

document.addEventListener("keydown", function(event) {
if (event.code === "Space") {
jump();
}
});

function jump() {
if (character.classList != "animate") {
character.classList.add("animate");
}
setTimeout(function() {
character.classList.remove("animate");
}, 300);
}

const checkCollision = setInterval(function() {
const characterTop = parseInt(window.getComputedStyle(character).getPropertyValue("top"));
const blockLeft = parseInt(window.getComputedStyle(block).getPropertyValue("left"));

if (blockLeft < 20 && blockLeft > 0 && characterTop >= 130) {
block.style.animation = "none";
block.style.display = "none";
alert("Game Over");
}
}, 10);