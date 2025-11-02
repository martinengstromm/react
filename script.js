document.getElementById("showMessageBtn").addEventListener("click", function() {
    alert("Hello, JavaScript!");
});

document.addEventListener("DOMContentLoaded", function () {
    // Hämta alla bakgrundsbilder
    const backgroundImages = document.querySelectorAll(".random-bg");

    // Slumpa fram ett index
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);

    // Lägg till klassen "active" för den slumpmässigt valda bilden
    backgroundImages[randomIndex].classList.add("active");
});

document.addEventListener("DOMContentLoaded", function () {
    // Hämta alla e-postlänkar (både i headern och kontaktsektionen)
    const emailLinks = document.querySelectorAll(".email, .contact-card p strong + br + p"); 

    emailLinks.forEach(email => {
        email.addEventListener("mouseover", function () {
            this.style.color = "#1E90FF"; // Elegant blå färg (DodgerBlue)
            this.style.textDecoration = "underline"; // Understreck vid hover
            this.style.transition = "color 0.3s ease, text-decoration 0.3s ease";
        });

        email.addEventListener("mouseout", function () {
            this.style.color = ""; // Återställ färgen
            this.style.textDecoration = "none"; // Ta bort underline
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const videoContainer = document.querySelector(".video-container"); // Videon
    const placeholder = document.querySelector(".video-placeholder");

    let originalTop = videoContainer.offsetTop; // Startpositionen för videon
    let stickyPoint = null; // Här sparar vi var den blev sticky
    let isSticky = false;
    let lastScrollTop = window.scrollY;

    window.addEventListener("scroll", function () {
        const scrollPosition = window.scrollY;
        const videoCurrentPosition = videoContainer.getBoundingClientRect().top;
        const scrollingDown = scrollPosition > lastScrollTop;
        const scrollingUp = scrollPosition < lastScrollTop;

        lastScrollTop = scrollPosition; // Uppdaterar scroll-position

        // **Gör videon sticky när den når toppen naturligt**
        if (scrollingDown && videoCurrentPosition <= 0 && !isSticky) {
            videoContainer.classList.add("sticky");
            videoContainer.style.position = "fixed";
            videoContainer.style.top = "0";
            placeholder.style.display = "block"; // Bevarar layouten
            placeholder.style.height = `${videoContainer.offsetHeight}px`; // Matcha höjden
            stickyPoint = scrollPosition; // Spara var den blev sticky
            isSticky = true;
        } 

        // **Lossna exakt där den blev sticky**
        if (scrollingUp && scrollPosition <= stickyPoint && isSticky) {
            videoContainer.classList.remove("sticky");
            videoContainer.style.position = "relative";
            videoContainer.style.top = "auto";
            placeholder.style.display = "none";
            isSticky = false;
        }
    });
});

function focusInput(element) {
    element.style.backgroundColor = "#e6ffe6";
    element.style.border = "2px solid #007fff";
}

function blurInput(element) {
    element.style.backgroundColor = "";
    element.style.border = "";
}

// jQuery-demo
$(function () {
  // FadeTo: växla transparens på textblocken
  $('#fadeButton').on('click', function () {
    $('#text1').fadeTo(400, 0.3);
    $('#text2').fadeTo(400, 1);
  });

  // SlideToggle: öppna/stäng undermeny
  $('#mainMenu').on('click', function () {
    $('#submenu').slideToggle(200);
  });
});

// jQuery UI - Draggable box
$(function() {
    $("#draggable-box").draggable();
});

// Canvas: rita och rotera en triangel (jQuery styr interaktionen)
$(function () {
  const $canvas = $('#demoCanvas');
  if ($canvas.length === 0) return; // Om sektionen inte finns, avsluta

  const canvas = $canvas[0];
  const ctx = canvas.getContext('2d');
  let angle = 0; // grader

  // Funktion för att rita triangeln
  function drawTriangle(deg) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    // Flytta origo till mitten så rotationen syns snyggt
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(deg * Math.PI / 180);

    // --- TRIANGEL ---
    const A = { x: 0,   y: -60 };
    const B = { x: -70, y: 40 };
    const C = { x: 70,  y: 40 };

    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(B.x, B.y);
    ctx.lineTo(C.x, C.y);
    ctx.closePath();

    // Färg och kant
    ctx.fillStyle = '#2C02AA';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#007fff';
    ctx.stroke();

    ctx.restore();
  }

  // Funktion för att uppdatera vinkel och rita om
  function setAngle(newDeg) {
    angle = newDeg;
    drawTriangle(angle);
  }

  // Startläge
  setAngle(0);

  // jQuery-events för knapparna
  $('#rotLeft').on('click',  () => setAngle(angle - 25));
  $('#rotRight').on('click', () => setAngle(angle + 25));
});
