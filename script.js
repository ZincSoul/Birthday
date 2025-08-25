// Utilities
const $ = (s, o=document) => o.querySelector(s);

const yearSpan = $("#year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Modal controls
const modal = $("#modal");
const surpriseBtn = $("#surpriseBtn");
const closeBtn = $(".close");
const confettiBtn = $("#confettiBtn");

surpriseBtn?.addEventListener("click", () => {
  modal?.classList.add("show");
  modal?.setAttribute("aria-hidden", "false");
});
closeBtn?.addEventListener("click", () => {
  modal?.classList.remove("show");
  modal?.setAttribute("aria-hidden", "true");
});
modal?.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }
});

// Play/Pause song
const playBtn = $("#playSong");
const audio = $("#song");
playBtn?.addEventListener("click", async () => {
  if (!audio) return;
  try{
    if (audio.paused) {
      await audio.play();
      playBtn.textContent = "Pause Our Song ⏸️";
      playBtn.setAttribute("aria-pressed", "true");
    } else {
      audio.pause();
      playBtn.textContent = "Play Our Song 🎵";
      playBtn.setAttribute("aria-pressed", "false");
    }
  }catch(e){
    alert("Add your song at assets/music/your-song.mp3 to play 🎵");
  }
});

// Minimal confetti
function confetti(){
  const count = 120;
  for(let i=0;i<count;i++){
    const s = document.createElement('span');
    s.className = 'conf';
    s.style.left = Math.random()*100 + 'vw';
    s.style.top = '-10px';
    s.style.width = s.style.height = 6 + Math.random()*6 + 'px';
    s.style.animationDuration = 3 + Math.random()*2 + 's';
    document.body.appendChild(s);
    setTimeout(()=>s.remove(), 6000);
  }
}
confettiBtn?.addEventListener("click", confetti);

// Confetti styles injected
const style = document.createElement('style');
style.textContent = `
.conf{
  position:fixed; background: hsl(${Math.random()*360}, 90%, 60%);
  transform: translateY(0);
  animation: fall linear forwards;
  z-index: 9999;
}
@keyframes fall {
  to { transform: translateY(110vh) rotate(720deg); opacity:.9 }
}`;
document.head.appendChild(style);
