(function() {
  let imgWarhol;
  let sequence = [];
  let playerStep = 0;
  let activeQuadrant = -1;
  let message = "Click START";
  let gameState = 0; // 0: Start, 1: Showing sequence, 2: Player's turn, 3: Game over, 4: Waiting, 5: Victory/Invitation!
  let sequenceTimer = null;
  let p5MemoryInitialized = false;

  // Level required to unlock the special invitation
  const TARGET_LEVEL = 10;

  function initializeMemory() {
    const faqGame = document.getElementById("faq-juego");
    if (!faqGame) return;

    const start = () => {
      if (faqGame.open && !p5MemoryInitialized && typeof p5 !== "undefined") {
        p5MemoryInitialized = true;
        new p5(gameSketch);
      }
    };

    faqGame.addEventListener("toggle", start);
    start(); // Starts immediately if <details> already has the "open" attribute
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeMemory);
  } else {
    initializeMemory();
  }

  const gameSketch = (p) => {
    p.preload = function() {
      imgWarhol = p.loadImage(
        '/workshop_glioma_web/Figuras/warhol_brain_fixed.png',
        () => console.log("MRI image loaded."),
        () => {
          imgWarhol = p.loadImage('https://raw.githubusercontent.com/pamelaFranco/workshop_glioma_web/master/Figuras/warhol_brain_fixed.png');
        }
      );
    };

    p.setup = function() {
      let container = document.getElementById('game-container');
      let width = (container && container.offsetWidth > 0) ? container.offsetWidth : 480;
      let canvas = p.createCanvas(width, width);
      canvas.parent('game-container');
    };

    p.draw = function() {
      p.background(0);

      if (imgWarhol) {
        p.image(imgWarhol, 0, 0, p.width, p.height);
      }

      drawHighlight();
      drawUI();
    };

    function drawHighlight() {
      if (activeQuadrant !== -1) {
        p.noStroke();
        p.fill(255, 170);
        let midX = p.width / 2;
        let midY = p.height / 2;

        if (activeQuadrant === 0) p.rect(0, 0, midX, midY);
        if (activeQuadrant === 1) p.rect(midX, 0, midX, midY);
        if (activeQuadrant === 2) p.rect(0, midY, midX, midY);
        if (activeQuadrant === 3) p.rect(midX, midY, midX, midY);
      }
    }

    function drawUI() {
      if (gameState === 5) {
        p.fill(0, 230);
        p.noStroke();
        p.rect(20, 20, p.width - 40, p.height - 40, 12);

        p.stroke(166, 55, 55);
        p.strokeWeight(2);
        p.noFill();
        p.rect(25, 25, p.width - 50, p.height - 50, 10);

        p.noStroke();
        p.fill(255);
        p.textAlign(p.CENTER, p.CENTER);

        p.textSize(22);
        p.text("Excellent memory!", p.width / 2, p.height / 2 - 60);

        p.textSize(14);
        p.fill(220);
        let invitationText = "See you on December 10th at the\nInterpretable AI in Neuro-Oncology Workshop.";
        p.text(invitationText, p.width / 2, p.height / 2);

        p.fill(166, 55, 55);
        p.rect(p.width / 2 - 70, p.height / 2 + 70, 140, 40, 6);
        p.fill(255);
        p.textSize(14);
        p.text("PLAY AGAIN", p.width / 2, p.height / 2 + 90);
        return;
      }

      p.fill(0, 200);
      p.noStroke();
      p.rect(p.width / 2 - 140, 15, 280, 75, 8);

      p.fill(255);
      p.textSize(15);
      p.textAlign(p.CENTER, p.CENTER);
      p.text(message, p.width / 2, 38);

      p.textSize(13);
      p.fill(166, 55, 55);
      p.text("Level / Sequence: " + sequence.length, p.width / 2, 65);

      if (gameState === 0 || gameState === 3) {
        p.fill(166, 55, 55);
        p.rect(p.width / 2 - 55, p.height - 55, 110, 40, 6);
        p.fill(255);
        p.textSize(16);
        p.text("START", p.width / 2, p.height - 35);
      }
    }

    function playSequence() {
      gameState = 1;
      message = "Watch the sequence...";
      let idx = 0;

      if (sequenceTimer) clearInterval(sequenceTimer);

      sequenceTimer = setInterval(() => {
        if (idx < sequence.length) {
          activeQuadrant = sequence[idx];
          setTimeout(() => {
            activeQuadrant = -1;
          }, 500);
          idx++;
        } else {
          clearInterval(sequenceTimer);
          activeQuadrant = -1;
          gameState = 2;
          message = "Your turn! Repeat";
        }
      }, 850);
    }

    function addStep() {
      sequence.push(p.floor(p.random(0, 4)));
      playerStep = 0;
      playSequence();
    }

    p.mousePressed = function() {
      if (gameState === 5 &&
          p.mouseX > p.width / 2 - 70 && p.mouseX < p.width / 2 + 70 &&
          p.mouseY > p.height / 2 + 70 && p.mouseY < p.height / 2 + 110) {
        sequence = [];
        addStep();
        return;
      }

      if ((gameState === 0 || gameState === 3) &&
          p.mouseX > p.width / 2 - 55 && p.mouseX < p.width / 2 + 55 &&
          p.mouseY > p.height - 55 && p.mouseY < p.height - 15) {
        sequence = [];
        addStep();
        return;
      }

      if (gameState === 2) {
        let clickedQuadrant = detectQuadrant(p.mouseX, p.mouseY);
        if (clickedQuadrant !== -1) {
          activeQuadrant = clickedQuadrant;

          if (clickedQuadrant === sequence[playerStep]) {
            playerStep++;
            if (playerStep >= sequence.length) {
              if (sequence.length >= TARGET_LEVEL) {
                gameState = 5;
              } else {
                gameState = 4;
                message = "Well done!";
                setTimeout(() => {
                  activeQuadrant = -1;
                  addStep();
                }, 1000);
              }
            }
          } else {
            gameState = 3;
            message = "Wrong! Restart";
            activeQuadrant = -1;
            sequence = [];
          }
        }
      }
    };

    p.mouseReleased = function() {
      if (gameState === 2) {
        activeQuadrant = -1;
      }
    };

    function detectQuadrant(mx, my) {
      let midX = p.width / 2;
      let midY = p.height / 2;

      if (mx >= 0 && mx < midX && my >= 0 && my < midY) return 0;
      if (mx >= midX && mx <= p.width && my >= 0 && my < midY) return 1;
      if (mx >= 0 && mx < midX && my >= midY && my <= p.height) return 2;
      if (mx >= midX && mx <= p.width && my >= midY && my <= p.height) return 3;

      return -1;
    }
  };
})();