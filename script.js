// =========================
// MUSIC
// =========================

const music = document.getElementById("birthdayMusic");

function startMusic() {
  if (!music) return;

  music.volume = 0.35;

  music.play().catch(() => {
    console.log("Music waiting for user interaction.");
  });
}


// =========================
// SCREEN CHANGE
// =========================

function showScreen(id) {

  // Music start
  startMusic();

  // Sab screens hide
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  // Selected screen show
  const selectedScreen = document.getElementById(id);

  if (selectedScreen) {
    selectedScreen.classList.add("active");
  }

}


// =========================
// PASSWORD
// =========================

let code = "";

const PASSCODE = "0101";


// =========================
// NUMBER BUTTON
// =========================

function pressKey(number) {

  if (code.length >= 4) {
    return;
  }

  code += number;

  updateDots();

  if (code.length === 4) {

    if (code === PASSCODE) {

      setTimeout(() => {

        code = "";

        updateDots();

        document.getElementById("error").innerText = "";

        showScreen("envelope");

      }, 400);

    } else {

      document.getElementById("error").innerText =
        "Wrong code... try again ❤️";

      setTimeout(() => {

        code = "";

        updateDots();

        document.getElementById("error").innerText = "";

      }, 900);

    }

  }

}


// =========================
// DOTS
// =========================

function updateDots() {

  const dots = document.querySelectorAll(".dots span");

  dots.forEach((dot, index) => {

    if (index < code.length) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }

  });

}


// =========================
// CLEAR
// =========================

function clearCode() {

  code = "";

  updateDots();

  const error = document.getElementById("error");

  if (error) {
    error.innerText = "";
  }

}


// =========================
// BACKSPACE
// =========================

function backspace() {

  code = code.slice(0, -1);

  updateDots();

}


// =========================
// KEYBOARD
// =========================

document.addEventListener("keydown", function(event) {

  if (
    event.key >= "0" &&
    event.key <= "9"
  ) {

    pressKey(event.key);

  }

  if (event.key === "Backspace") {

    backspace();

  }

  if (event.key === "Escape") {

    clearCode();

  }

});