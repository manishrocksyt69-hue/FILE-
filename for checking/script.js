const PHOTO_COUNT = 20;
const PHOTO_PREFIX = "images/photo"; // images/photo1.jpeg ... images/photo20.jpeg
const PHOTO_EXT = ".jpeg"; // ya jpg, png etc

// DOM reference
const photosGrid = document.getElementById('photos-grid');

// ==== BUILD GRID ====
function buildPhotosGrid(){
  photosGrid.innerHTML = '';
  for(let i=1; i<=PHOTO_COUNT; i++){
    const card = document.createElement('div');
    card.className = 'photo-card';

    const inner = document.createElement('div');
    inner.className = 'photo-inner';
    inner.style.backgroundImage = `url('${PHOTO_PREFIX}${i}${PHOTO_EXT}')`;

    const num = document.createElement('div');
    num.className = 'photo-number';
    num.innerText = '#' + i;

    card.appendChild(inner);
    card.appendChild(num);

    // Click to open lightbox
    card.onclick = () => openPhotoLightbox(`${PHOTO_PREFIX}${i}${PHOTO_EXT}`, i);

    photosGrid.appendChild(card);
  }
}

// ==== LIGHTBOX ====
function openPhotoLightbox(url, idx){
  const overlay = document.createElement('div');
  overlay.style.position='fixed';
  overlay.style.top='0';
  overlay.style.left='0';
  overlay.style.width='100%';
  overlay.style.height='100%';
  overlay.style.background='rgba(0,0,0,0.9)';
  overlay.style.display='flex';
  overlay.style.alignItems='center';
  overlay.style.justifyContent='center';
  overlay.style.zIndex=3000;

  const img = document.createElement('img');
  img.src = url;
  img.style.maxWidth='92%';
  img.style.maxHeight='92%';
  img.style.borderRadius='14px';
  img.style.boxShadow='0 30px 80px rgba(0,0,0,0.7)';
  img.style.transition='transform 0.4s ease';
  overlay.appendChild(img);

  // Click overlay to close
  overlay.onclick = () => overlay.remove();

  // Optional: swipe / arrow navigation for future
  document.body.appendChild(overlay);

  firebaseLog('photos/view', {index: idx, ts: Date.now()});
}

// ==== INITIALIZE PHOTO GALLERY ====
function initPhotoGallery(){
  buildPhotosGrid();

  // Optional: auto-scroll effect
  photosGrid.addEventListener('wheel', e => {
    e.preventDefault();
    photosGrid.scrollBy({ left: e.deltaY < 0 ? -120 : 120, behavior: 'smooth' });
  });
}
// ===== BACKGROUND MUSIC =====
const bgMusic = document.getElementById('bg-music');

// Play music on first interaction (for mobile autoplay restrictions)
document.body.addEventListener('click', () => {
  try { bgMusic.play().catch(()=>{}); } catch(e){}
}, { once:true });

// ===== BALLOONS & SPARKS =====
function spawnBalloons(){
  const count = 6 + Math.floor(Math.random()*6);
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className='balloon';
    el.style.left = (Math.random()*90)+'vw';
    el.style.bottom = '-120px';
    el.style.opacity = 0.7 + Math.random()*0.3;
    el.style.animationDuration = (6 + Math.random()*6)+'s';
    el.style.background = `radial-gradient(circle at 30% 30%, ${lightenColor('#ff66cc',20)}, ${darkenColor('#ff66cc',8)})`;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(), (Math.random()*8000 + 6000));
  }
}

function spawnSparks(){
  const count = 10 + Math.floor(Math.random()*12);
  for(let i=0;i<count;i++){
    const s = document.createElement('div');
    s.className='spark';
    s.style.left = (Math.random()*98)+'vw';
    s.style.top = (-10 - Math.random()*40)+'vh';
    s.style.background = `linear-gradient(180deg, ${lightenColor('#ff66cc',30)}, #ff66cc)`;
    s.style.animationDuration = (4 + Math.random()*6)+'s';
    document.body.appendChild(s);
    setTimeout(()=>s.remove(), (Math.random()*9000 + 3000));
  }
}

// Auto spawn balloons and sparks on intervals
setInterval(spawnBalloons, 2500);
setInterval(spawnSparks, 1500);

// ===== CONFETTI =====
function launchConfetti(n){
  for(let i=0;i<n;i++){
    const c = document.createElement('div');
    c.style.position='fixed';
    c.style.left = (Math.random()*100)+'vw';
    c.style.top = '-10px';
    const size = 6 + Math.random()*10;
    c.style.width = size+'px';
    c.style.height = size+'px';
    c.style.background = (Math.random()>0.5) ? '#ff69b4' : '#ffd6e8';
    c.style.borderRadius = '3px';
    c.style.zIndex = 2500;
    c.style.opacity = 0.95;
    c.style.transform = `rotate(${Math.random()*360}deg)`;
    c.style.transition = 'transform 2s linear, top 2s linear, opacity 2s linear';
    document.body.appendChild(c);
    requestAnimationFrame(()=>{
      c.style.top = (70 + Math.random()*50) + 'vh';
      c.style.transform = `translateX(${ -50 + Math.random()*100 }vw) rotate(${Math.random()*720}deg)`;
      c.style.opacity = 0;
    });
    setTimeout(()=>c.remove(), 2200);
  }
}

// ===== FIREWORKS =====
let fwReq = null;
let fwCtx = null;
let fwParticles = [];

function startFireworks(){
  const canvas = document.getElementById('fireworks-canvas');
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  fwCtx = canvas.getContext('2d');
  fwParticles = [];

  function spawn(){
    const cx = Math.random()*canvas.width;
    const cy = Math.random()*canvas.height*0.45;
    const hue = 300 + Math.random()*40;
    for(let i=0;i<60;i++){
      fwParticles.push({
        x:cx, y:cy,
        vx: (Math.random()*6-3)*(Math.random()*1.2+0.2),
        vy: (Math.random()*6-6)*(Math.random()*0.8+0.2),
        life: 60 + Math.random()*60,
        hue: hue + (Math.random()*40-20)
      });
    }
  }

  function loop(){
    fwReq = requestAnimationFrame(loop);
    fwCtx.globalCompositeOperation = 'source-over';
    fwCtx.fillStyle = 'rgba(6,6,12,0.15)';
    fwCtx.fillRect(0,0,canvas.width,canvas.height);
    fwCtx.globalCompositeOperation = 'lighter';
    for(let i=fwParticles.length-1;i>=0;i--){
      const p = fwParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12;
      p.life--;
      fwCtx.beginPath();
      fwCtx.fillStyle = `hsl(${p.hue} 80% 60% / ${Math.max(0.05,p.life/100)})`;
      fwCtx.arc(p.x,p.y, Math.max(1, p.life/20), 0, Math.PI*2);
      fwCtx.fill();
      if(p.life<=0) fwParticles.splice(i,1);
    }
  }

  spawn();
  fwReq = requestAnimationFrame(loop);
  canvas._fwInterval = setInterval(spawn, 700);
}

function stopFireworks(){
  cancelAnimationFrame(fwReq);
  fwReq = null;
  const canvas = document.getElementById('fireworks-canvas');
  if(canvas._fwInterval) clearInterval(canvas._fwInterval);
  if(fwCtx) fwCtx.clearRect(0,0,canvas.width,canvas.height);
}

// ===== SLIDER NAVIGATION (VIDEO / MESSAGE / CAFE) =====
let currentSlide = 0;
const mainSlider = document.getElementById('main-slider');
const slides = mainSlider.querySelectorAll('.slide-page');

function sliderShowSlide(i){
  mainSlider.style.transform = `translateX(-${i*100}vw)`;
  currentSlide = i;
  // fireworks only on final slide
  if(i===1) startFireworks(); else stopFireworks();
}

function nextPage(){
  if(currentSlide < slides.length-1) sliderShowSlide(currentSlide+1);
}

// ==== Helper colors for balloons / sparks ====
function lightenColor(hex, percent){
  const c = hex.replace('#','');
  const num = parseInt(c,16);
  let r = (num>>16) + percent; if(r>255) r=255;
  let g = ((num>>8)&0x00FF) + percent; if(g>255) g=255;
  let b = (num & 0x0000FF) + percent; if(b>255) b=255;
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}
function darkenColor(hex, percent){
  const c = hex.replace('#','');
  const num = parseInt(c,16);
  let r = (num>>16) - percent; if(r<0) r=0;
  let g = ((num>>8)&0x00FF) - percent; if(g<0) g=0;
  let b = (num & 0x0000FF) - percent; if(b<0) b=0;
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}

// Call on page load or when showing photo frame page
initPhotoGallery();

// ==== OPTIONAL: SKIP BUTTON (if needed) ====
// Example: jump directly to gift page
/*
const skipBtn = document.createElement('button');
skipBtn.className='btn';
skipBtn.innerText='Skip Photos';
skipBtn.onclick = showGiftRevealPage;
document.querySelector('#photo-frame-page .card').appendChild(skipBtn);
*/