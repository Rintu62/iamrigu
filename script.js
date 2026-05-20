// TYPING EFFECT

const typing = document.getElementById('typing');

const words = [
  'AI/ML Developer',
  'AI Programmer',
  'Frontend Developer',
  'Freelancer'
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if (!deleting) {
    typing.textContent = currentWord.substring(0, charIndex++);

    if (charIndex > currentWord.length) {
      deleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }

  } else {

    typing.textContent = currentWord.substring(0, charIndex--);

    if (charIndex < 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 50 : 120);
}

typeEffect();


// MOBILE MENU

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.onclick = () => {
  navLinks.classList.toggle('active');
};


// MATRIX EFFECT

const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];

for (let i = 0; i < columns; i++) {
  drops[i] = 1;
}

function drawMatrix() {

  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#00ff88';
  ctx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {

    const text = letters[Math.floor(Math.random() * letters.length)];

    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(drawMatrix, 35);


//

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

//pyhton
// POPUP SYSTEM 

const pythonBtn = document.getElementById('pythonBtn');

const popup = document.getElementById('popup');

const closeBtn = document.getElementById('closeBtn');


// OPEN

pythonBtn.onclick = () => {
  popup.classList.add('show');
};


// CLOSE BUTTON

closeBtn.onclick = () => {
  popup.classList.remove('show');
};


// OUTSIDE CLICK CLOSE

window.onclick = (e) => {

  if (e.target === popup) {
    popup.classList.remove('show');
  }
};


// ESC CLOSE

document.addEventListener('keydown', (e) => {

  if (e.key === 'Escape') {
    popup.classList.remove('show');
  }
});


// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
