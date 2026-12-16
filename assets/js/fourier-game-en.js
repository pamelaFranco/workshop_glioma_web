(function() {
  let imgOriginal;
  let imgFiltered;
  let imgKSpace;
  let lowSlider;
  let highSlider;
  let p5FourierInitialized = false;

  function initializeFourier() {
    const faqFourier = document.getElementById("faq-fourier");
    if (!faqFourier) return;

    const start = () => {
      if (faqFourier.open && !p5FourierInitialized && typeof p5 !== "undefined") {
        p5FourierInitialized = true;
        new p5(sketchFourier);
      }
    };

    faqFourier.addEventListener("toggle", start);
    start();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeFourier);
  } else {
    initializeFourier();
  }

  const sketchFourier = (p) => {
    const IMG_WIDTH = 256;
    const IMG_HEIGHT = 256;
    let imageLoadedSuccess = false;

    p.preload = function() {
      imgOriginal = p.loadImage(
        'https://raw.githubusercontent.com/pamelaFranco/workshop_glioma/main/Figuras/brain_mri.png',
        (img) => {
          imageLoadedSuccess = true;
          img.resize(IMG_WIDTH, IMG_HEIGHT);
          if (lowSlider) applyFourierFilter();
        },
        () => {
          imageLoadedSuccess = false;
        }
      );
    };

    function generateBrainPhantom() {
      let img = p.createImage(IMG_WIDTH, IMG_HEIGHT);
      img.loadPixels();
      let cx = IMG_WIDTH / 2;
      let cy = IMG_HEIGHT / 2;

      for (let y = 0; y < IMG_HEIGHT; y++) {
        for (let x = 0; x < IMG_WIDTH; x++) {
          let idx = (x + y * IMG_WIDTH) * 4;
          let dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
          let val = 15;

          if (dist < 100 && dist >= 90) {
            val = 220;
          } else if (dist < 90 && dist >= 80) {
            val = 40;
          } else if (dist < 80) {
            val = 110;
            let dx = Math.abs(x - cx);
            let dy = Math.abs(y - cy);
            if (dx < 25 && dy < 45 && dist > 12) {
              val = 245;
            }
            let pattern = Math.sin(x / 5) * Math.cos(y / 5);
            val += pattern * 40;
          }

          val = p.constrain(val, 0, 255);
          img.pixels[idx] = val;
          img.pixels[idx + 1] = val;
          img.pixels[idx + 2] = val;
          img.pixels[idx + 3] = 255;
        }
      }
      img.updatePixels();
      return img;
    }

    p.setup = function() {
      let container = document.getElementById('fourier-game-container');
      let width = (container && container.offsetWidth > 0) ? container.offsetWidth : 600;
      let canvas = p.createCanvas(width, 380);
      canvas.parent('fourier-game-container');

      if (!imageLoadedSuccess || !imgOriginal || imgOriginal.width <= 1) {
        imgOriginal = generateBrainPhantom();
      }

      imgFiltered = p.createImage(IMG_WIDTH, IMG_HEIGHT);
      imgKSpace = p.createImage(IMG_WIDTH, IMG_HEIGHT);

      let controls = p.createDiv().parent('fourier-game-container');
      controls.style('padding', '12px 18px 18px 18px');
      controls.style('background', '#0f172a');

      p.createP("<b>Low Frequencies (Center of k-space / Contrast):</b>")
        .parent(controls)
        .style('color', '#f8fafc')
        .style('font-size', '0.9rem')
        .style('margin', '4px 0 4px 0');
      lowSlider = p.createSlider(1, 10, 10, 1).parent(controls);
      lowSlider.style('width', '100%');

      p.createP("<b>High Frequencies (Periphery of k-space / Details):</b>")
        .parent(controls)
        .style('color', '#f8fafc')
        .style('font-size', '0.9rem')
        .style('margin', '12px 0 4px 0');
      highSlider = p.createSlider(0, 10, 0, 1).parent(controls);
      highSlider.style('width', '100%');

      applyFourierFilter();
      lowSlider.input(applyFourierFilter);
      highSlider.input(applyFourierFilter);
    };

    p.draw = function() {
      p.background(15);

      let size = p.min((p.width - 60) / 2, 220);
      let gap = (p.width - (size * 2)) / 3;

      if (imgKSpace && imgKSpace.width > 1) {
        p.image(imgKSpace, gap, 40, size, size);
      }
      p.fill(255);
      p.textSize(13);
      p.textAlign(p.CENTER, p.CENTER);
      p.text("k-Space (Frequencies)", gap + size / 2, 20);

      if (imgFiltered && imgFiltered.width > 1) {
        p.image(imgFiltered, gap * 2 + size, 40, size, size);
      }
      p.text("Reconstructed Image", gap * 2 + size + size / 2, 20);

      p.fill(30);
      p.stroke(2, 132, 199);
      p.rect(gap, size + 55, p.width - (gap * 2), 55, 8);

      p.noStroke();
      p.fill(200);
      p.textSize(11);
      p.textAlign(p.CENTER, p.CENTER);
      p.text("The center of k-space provides overall structure and contrast.", p.width / 2, size + 72);
      p.text("The outer edges provide sharpness and edge definition.", p.width / 2, size + 88);
    };

    function applyFourierFilter() {
      if (!imgOriginal || imgOriginal.width <= 1 || !imgFiltered || !imgKSpace) return;

      imgOriginal.loadPixels();
      imgFiltered.loadPixels();
      imgKSpace.loadPixels();

      let blurVal = 11 - lowSlider.value();
      let highVal = highSlider.value();

      let w = IMG_WIDTH;
      let h = IMG_HEIGHT;
      let cx = w / 2;
      let cy = h / 2;
      let maxRadius = Math.sqrt(cx * cx + cy * cy);

      let lowRadius = (lowSlider.value() / 10) * (maxRadius * 0.4);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let idx = (x + y * w) * 4;
          let val = imgOriginal.pixels[idx];

          let smoothVal = val;
          if (blurVal > 1) {
            let sum = 0, count = 0;
            let step = Math.floor(blurVal);
            for (let dy = -step; dy <= step; dy += step) {
              for (let dx = -step; dx <= step; dx += step) {
                let nx = p.constrain(x + dx, 0, w - 1);
                let ny = p.constrain(y + dy, 0, h - 1);
                sum += imgOriginal.pixels[(nx + ny * w) * 4];
                count++;
              }
            }
            smoothVal = sum / count;
          }

          let edgeVal = 0;
          if (highVal > 0 && x > 0 && y > 0) {
            let prevX = imgOriginal.pixels[((x - 1) + y * w) * 4];
            let prevY = imgOriginal.pixels[(x + (y - 1) * w) * 4];
            edgeVal = (Math.abs(val - prevX) + Math.abs(val - prevY)) * (highVal * 0.8);
          }

          let finalVal = p.constrain(smoothVal + edgeVal, 0, 255);
          imgFiltered.pixels[idx] = finalVal;
          imgFiltered.pixels[idx + 1] = finalVal;
          imgFiltered.pixels[idx + 2] = finalVal;
          imgFiltered.pixels[idx + 3] = 255;

          let dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
          let kVal = 0;

          if (dist <= lowRadius) {
            kVal = Math.exp(-dist / 15) * 255;
          }

          if (highVal > 0 && dist > lowRadius) {
            kVal += (highVal / 10) * (50 + Math.random() * 40);
          }

          kVal = p.constrain(kVal, 0, 255);
          imgKSpace.pixels[idx] = kVal;
          imgKSpace.pixels[idx + 1] = kVal;
          imgKSpace.pixels[idx + 2] = kVal;
          imgKSpace.pixels[idx + 3] = 255;
        }
      }

      imgFiltered.updatePixels();
      imgKSpace.updatePixels();
    }
  };
})();