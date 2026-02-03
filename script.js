let noScale = 1;

function openEnvelope() {
  const env = document.getElementById("envelope");
  env.classList.add("open");

  // Wait for flap animation, then switch scene
  setTimeout(() => {
    switchScene("scene1", "scene2");
  }, 800); 
}


function moveNo() {
  const btn = document.getElementById("noBtn");
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 200 - 100;

  noScale -= 0.08;
  btn.style.transform = `translate(${x}px, ${y}px) scale(${noScale})`;

  if (noScale < 0.5) {
    btn.innerText = "Please 🥺";
  }
}

function sayYes() {
  switchScene("scene2", "scene3");

  const iframe = document.getElementById("song");
  iframe.src = iframe.src; // force reload + autoplay
}

function switchScene(from, to) {
  document.getElementById(from).classList.remove("active");
  document.getElementById(to).classList.add("active");
}
