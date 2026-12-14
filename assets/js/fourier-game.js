(function() {
  let imgOriginal;
  let imgFiltrada;
  let imgKSpace;
  let sliderBajas;
  let sliderAltas;
  let p5FourierIniciado = false;

  function inicializarFourier() {
    const faqFourier = document.getElementById("faq-fourier");
    if (!faqFourier) return;

    const arrancar = () => {
      if (faqFourier.open && !p5FourierIniciado && typeof p5 !== "undefined") {
        p5FourierIniciado = true;
        new p5(sketchFourier);
      }
    };

    faqFourier.addEventListener("toggle", arrancar);
    arrancar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarFourier);
  } else {
    inicializarFourier();
  }

  const sketchFourier = (p) => {
    const ANCHO_IMG = 256;
    const ALTO_IMG = 256;
    let imagenCargadaExito = false;

    p.preload = function() {
      imgOriginal = p.loadImage(
        'https://raw.githubusercontent.com/pamelaFranco/workshop_glioma/main/Figuras/brain_mri.png',
        (img) => {
          imagenCargadaExito = true;
          img.resize(ANCHO_IMG, ALTO_IMG);
          if (sliderBajas) aplicarFiltroFourier();
        },
        () => {
          imagenCargadaExito = false;
        }
      );
    };

    function generarFantomaCerebro() {
      let img = p.createImage(ANCHO_IMG, ALTO_IMG);
      img.loadPixels();
      let cx = ANCHO_IMG / 2;
      let cy = ALTO_IMG / 2;

      for (let y = 0; y < ALTO_IMG; y++) {
        for (let x = 0; x < ANCHO_IMG; x++) {
          let idx = (x + y * ANCHO_IMG) * 4;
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
            let patron = Math.sin(x / 5) * Math.cos(y / 5);
            val += patron * 40;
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
      let ancho = (container && container.offsetWidth > 0) ? container.offsetWidth : 600;
      let canvas = p.createCanvas(ancho, 380);
      canvas.parent('fourier-game-container');

      if (!imagenCargadaExito || !imgOriginal || imgOriginal.width <= 1) {
        imgOriginal = generarFantomaCerebro();
      }

      imgFiltrada = p.createImage(ANCHO_IMG, ALTO_IMG);
      imgKSpace = p.createImage(ANCHO_IMG, ALTO_IMG);

      let controles = p.createDiv().parent('fourier-game-container');
      controles.style('padding', '12px 18px 18px 18px');
      controles.style('background', '#0f172a');

      p.createP("<b>Frecuencias Bajas (Centro del espacio k / Contraste):</b>")
        .parent(controles)
        .style('color', '#f8fafc')
        .style('font-size', '0.9rem')
        .style('margin', '4px 0 4px 0');
      sliderBajas = p.createSlider(1, 10, 10, 1).parent(controles);
      sliderBajas.style('width', '100%');

      p.createP("<b>Frecuencias Altas (Periferia del espacio k / Detalles):</b>")
        .parent(controles)
        .style('color', '#f8fafc')
        .style('font-size', '0.9rem')
        .style('margin', '12px 0 4px 0');
      sliderAltas = p.createSlider(0, 10, 0, 1).parent(controles);
      sliderAltas.style('width', '100%');

      aplicarFiltroFourier();
      sliderBajas.input(aplicarFiltroFourier);
      sliderAltas.input(aplicarFiltroFourier);
    };

    p.draw = function() {
      p.background(15);

      let tamano = p.min((p.width - 60) / 2, 220);
      let gap = (p.width - (tamano * 2)) / 3;

      if (imgKSpace && imgKSpace.width > 1) {
        p.image(imgKSpace, gap, 40, tamano, tamano);
      }
      p.fill(255);
      p.textSize(13);
      p.textAlign(p.CENTER, p.CENTER);
      p.text("Espacio k (Frecuencias)", gap + tamano / 2, 20);

      if (imgFiltrada && imgFiltrada.width > 1) {
        p.image(imgFiltrada, gap * 2 + tamano, 40, tamano, tamano);
      }
      p.text("Imagen Reconstruida", gap * 2 + tamano + tamano / 2, 20);

      p.fill(30);
      p.stroke(2, 132, 199);
      p.rect(gap, tamano + 55, p.width - (gap * 2), 55, 8);

      p.noStroke();
      p.fill(200);
      p.textSize(11);
      p.textAlign(p.CENTER, p.CENTER);
      p.text("El centro del espacio k aporta la estructura global y el contraste.", p.width / 2, tamano + 72);
      p.text("Los bordes exteriores aportan la nitidez y la definición de los bordes.", p.width / 2, tamano + 88);
    };

    function aplicarFiltroFourier() {
      if (!imgOriginal || imgOriginal.width <= 1 || !imgFiltrada || !imgKSpace) return;

      imgOriginal.loadPixels();
      imgFiltrada.loadPixels();
      imgKSpace.loadPixels();

      let blurVal = 11 - sliderBajas.value();
      let highVal = sliderAltas.value();

      let w = ANCHO_IMG;
      let h = ALTO_IMG;
      let cx = w / 2;
      let cy = h / 2;
      let maxRadius = Math.sqrt(cx * cx + cy * cy);

      let radioBajas = (sliderBajas.value() / 10) * (maxRadius * 0.4);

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
          imgFiltrada.pixels[idx] = finalVal;
          imgFiltrada.pixels[idx + 1] = finalVal;
          imgFiltrada.pixels[idx + 2] = finalVal;
          imgFiltrada.pixels[idx + 3] = 255;

          let dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
          let kVal = 0;

          if (dist <= radioBajas) {
            kVal = Math.exp(-dist / 15) * 255;
          }

          if (highVal > 0 && dist > radioBajas) {
            kVal += (highVal / 10) * (50 + Math.random() * 40);
          }

          kVal = p.constrain(kVal, 0, 255);
          imgKSpace.pixels[idx] = kVal;
          imgKSpace.pixels[idx + 1] = kVal;
          imgKSpace.pixels[idx + 2] = kVal;
          imgKSpace.pixels[idx + 3] = 255;
        }
      }

      imgFiltrada.updatePixels();
      imgKSpace.updatePixels();
    }
  };
})();