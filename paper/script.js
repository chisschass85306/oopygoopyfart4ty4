const tx = document.getElementById('inp');
const but = document.getElementById('fa');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const brap = new Audio('media/wew.mp3');

function playMarioRipple(duration = 650, maxStrength = 40) {
  const feImage = document.getElementById('ripple-map');
  const disp = document.getElementById('ripple-disp');

  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  const start = performance.now();

  function frame(now) {
    const t = (now - start) / duration;
    if (t >= 1) {
      disp.setAttribute('scale', 0);
      return;
    }

    const radius = t * 1.3;
    const amplitude = Math.pow(1 - t, 1.3) * maxStrength;
    disp.setAttribute('scale', amplitude);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        // Centered at (0.5, 0.5) in the middle of the text
        const dx = x / size - 0.5;
        const dy = y / size - 0.5;
        const dist = Math.hypot(dx, dy);

        const band = Math.exp(-Math.pow((dist - radius) * 9, 2));
        const wave = Math.sin((dist - radius) * 40) * band;
        const invDist = dist > 0.0001 ? 1 / dist : 0;
        const idx = (y * size + x) * 4;

        data[idx]     = 128 + wave * dx * invDist * 127;
        data[idx + 1] = 128 + wave * dy * invDist * 127;
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    feImage.setAttribute('href', canvas.toDataURL());
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

but.addEventListener('click', async () => {
  if (tx.value.trim().toUpperCase() === "JERED") {
    playMarioRipple(1000, 45);
    brap.play();
    await tx.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 400, easing: 'ease-out', fill: 'forwards' }
    ).finished;

    tx.value = "COVENANT OF THE UNBROKEN ROAD AND THE SILENT WALL";
    tx.disabled = true;

    await wait(600);

    playMarioRipple(1000, 45);
    brap.play();
    await tx.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 400, easing: 'ease-out', fill: 'forwards' }
    ).finished;
  }
});
