import confetti from 'canvas-confetti';

document.querySelector('#app').innerHTML = `
  <div style="text-align: center; font-family: sans-serif; padding: 40px;">
    <h1>🎉 SELEBRASI BAB 6 LULUS! 🎉</h1>
    <p>Raka sudah resmi menguasai JavaScript Tooling & Ecosystem!</p>
    <button id="tombolPesta" style="padding: 10px 20px; font-size: 16px; cursor: pointer; background: #646cff; color: white; border: none; border-radius: 8px;">
      Nyalakan Petasan! 🚀
    </button>
  </div>
`;

// Jalankan efek confetti saat tombol diklik
document.querySelector('#tombolPesta').addEventListener('click', () => {
  confetti({
    particleCount: 150,
    spread: 80,
    origin: { y: 0.6 }
  });
});