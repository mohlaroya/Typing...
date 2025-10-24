const text = ["dasturchiman.", "o‘rganayapman.", "yaratayapman!"];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function type() {
  currentText = text[index];
  const display = document.querySelector(".typing");

  if (isDeleting) {
    display.textContent = currentText.substring(0, charIndex--);
  } else {
    display.textContent = currentText.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(type, 1000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index = (index + 1) % text.length;
    setTimeout(type, 300);
  } else {
    setTimeout(type, isDeleting ? 50 : 100);
  }
}

type();
