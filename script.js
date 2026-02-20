// --- Portfolio JavaScript - All Functions Fixed ---

// 1. Typing Effect for Hero Title
const typingElement = document.querySelector('.typing');
const roles = ["Santhosh K", "a Developer", "an AI Enthusiast", "a Problem Solver"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 50;
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 150;
  }

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    typeSpeed = 2000;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 500;
  }

  setTimeout(typeEffect, typeSpeed);
}

// 2. Scroll Reveal Animation + Skill Bars + Active Nav
function reveal() {
  var windowHeight = window.innerHeight;

  // Reveal elements on scroll
  var reveals = document.querySelectorAll('.reveal');
  for (var i = 0; i < reveals.length; i++) {
    var elementTop = reveals[i].getBoundingClientRect().top;
    if (elementTop < windowHeight - 150) {
      reveals[i].classList.add('active');
    }
  }

  // Skill Bar Animation
  var skillsSection = document.getElementById('skills');
  if (skillsSection) {
    var sectionTop = skillsSection.getBoundingClientRect().top;
    if (sectionTop < windowHeight - 200) {
      var skillFills = document.querySelectorAll('.skill-fill');
      for (var j = 0; j < skillFills.length; j++) {
        skillFills[j].style.width = skillFills[j].getAttribute('data-width');
      }
    }
  }

  // Active Nav Link on Scroll
  var sections = document.querySelectorAll('section');
  var allNavLinks = document.querySelectorAll('.nav-links a');
  var current = "";

  for (var k = 0; k < sections.length; k++) {
    var secTop = sections[k].offsetTop;
    if (window.scrollY >= secTop - 100) {
      current = sections[k].getAttribute('id');
    }
  }

  for (var l = 0; l < allNavLinks.length; l++) {
    allNavLinks[l].classList.remove('active');
    if (allNavLinks[l].getAttribute('href').includes(current)) {
      allNavLinks[l].classList.add('active');
    }
  }
}

// 3. Particles.js Configuration
function initParticles() {
  if (window.particlesJS) {
    particlesJS('particles-js', {
      "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#38bdf8" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": false },
        "size": { "value": 3, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#38bdf8", "opacity": 0.2, "width": 1 },
        "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
        "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
      },
      "retina_detect": true
    });
  }
}

// 4. Navbar Scroll Effect
window.addEventListener('scroll', function () {
  var navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.padding = "0.2rem 0";
    navbar.style.background = "rgba(15, 23, 42, 0.95)";
  } else {
    navbar.style.padding = "0.4rem 0";
    navbar.style.background = "rgba(15, 23, 42, 0.8)";
  }
  reveal();
});

// 5. Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  typeEffect();
  reveal();
  initParticles();

  // Mobile Menu Toggle
  var menuToggle = document.getElementById('mobile-menu');
  var mobileNavLinks = document.querySelector('.nav-links');
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      mobileNavLinks.style.display = mobileNavLinks.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // 6. Contact Form - Direct Email via Web3Forms API
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var btn = contactForm.querySelector('.btn-submit');
      var originalText = btn.innerHTML;

      btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
      btn.disabled = true;

      var formData = new FormData(contactForm);
      var jsonData = {};
      formData.forEach(function (value, key) {
        jsonData[key] = value;
      });

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(jsonData)
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          if (data.success) {
            document.getElementById("successMsg").innerText = "✅ Message sent successfully!";
            document.getElementById("successMsg").style.color = "#10b981";
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Sent!';
            contactForm.reset();
          } else {
            throw new Error(data.message || "Failed to send");
          }
        })
        .catch(function (error) {
          document.getElementById("successMsg").innerText = "❌ " + error.message;
          document.getElementById("successMsg").style.color = "#ef4444";
          btn.innerHTML = '<i class="fa-solid fa-xmark"></i> Error';
        })
        .then(function () {
          setTimeout(function () {
            btn.innerHTML = originalText;
            btn.disabled = false;
            document.getElementById("successMsg").innerText = "";
          }, 5000);
        });
    });
  }
});

// Scroll to Contact (for Get in Touch button)
function scrollToContact() {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

// 7. Certificate Modal / Lightbox
var certPdfMap = {
  'CERTIFICATION/2.png': 'CERTIFICATION/2.pdf',
  'CERTIFICATION/3.png': 'CERTIFICATION/3.pdf',
  'CERTIFICATION/4.png': 'CERTIFICATION/4.pdf',
  'CERTIFICATION/5.png': 'CERTIFICATION/5.pdf',
  'CERTIFICATION/6.png': 'CERTIFICATION/6.pdf'
};

function openCertModal(imgSrc) {
  var modal = document.getElementById('certModal');
  var modalImg = document.getElementById('certModalImg');
  var downloadBtn = document.getElementById('certModalDownload');

  modalImg.src = imgSrc;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Show download button only if PDF exists
  if (certPdfMap[imgSrc]) {
    downloadBtn.href = certPdfMap[imgSrc];
    downloadBtn.style.display = 'inline-flex';
  } else {
    downloadBtn.style.display = 'none';
  }

  // Animate in
  setTimeout(function () {
    modal.classList.add('active');
  }, 10);
}

function closeCertModal(event, forceClose) {
  var modal = document.getElementById('certModal');
  if (forceClose || event.target === modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(function () {
      modal.style.display = 'none';
    }, 300);
  }
}

// Close modal with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeCertModal(null, true);
  }
});
