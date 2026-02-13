function go(id) {
  document.querySelectorAll(".screen")
    .forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function playMusic() {
  document.getElementById("bgmusic").play();
}