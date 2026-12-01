"use strict";
// Archivos reales de fotos-videos; las rutas son relativas a la página.
const mediaFiles = [
  "WhatsApp Video 2026-12-01 at 2.02.35 PM.mp4",
  "WhatsApp Image 2026-12-01 at 2.01.32 PM (2).jpeg",
  "WhatsApp Image 2026-12-01 at 2.01.40 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.01.47 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.01.51 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.01.52 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.01.52 PM (2).jpeg",
  "WhatsApp Image 2026-12-01 at 2.01.52 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.07 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.07 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.08 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.36 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.36 PM (2).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.36 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.37 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.38 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.38 PM (2).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.38 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.39 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.40 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.41 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.41 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.44 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.44 PM (2).jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.44 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.02.45 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.03.11 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.03.12 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.03.12 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.03.13 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.03.13 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 2.03.14 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.03.14 PM.jpeg",
  "WhatsApp Video 2026-12-01 at 2.02.42 PM.mp4",
  "WhatsApp Image 2026-12-01 at 2.01.32 PM (1).jpeg",
  "WhatsApp Image 2026-12-01 at 2.01.32 PM.jpeg",
  "ultimo.mp4"
];
const soundtrack = {
  intro:"./musica/supernatural.mp3",
  finale:"./musica/into-the-sun.mp3"
};
const chapters = [...document.querySelectorAll(".chapter")];
const progress = document.querySelector("#progress");
const back = document.querySelector("#back");
const music = document.querySelector("#music");
const status = document.querySelector("#musicStatus");
let step=0, track="intro", musicEnabled=true;
const audio=new Audio(soundtrack.intro);
audio.preload="none";
audio.loop=true;
audio.volume=.35;
music.hidden=false;
audio.addEventListener("play",()=>music.textContent="Ⅱ Pausar música");
audio.addEventListener("pause",()=>music.textContent="♫ Música");
audio.addEventListener("ended",()=>music.textContent="♫ Música");
let sunflowerFinaleShown = false;
audio.addEventListener("playing", () => {
  if (track !== "finale" || sunflowerFinaleShown) return;
  sunflowerFinaleShown = true;

  const overlay = document.createElement("div");
  overlay.id = "sunflower-finale";
  overlay.setAttribute("aria-hidden", "true");

  const columns = Math.ceil(window.innerWidth / 95);
  for (let column = 0; column < columns; column++) {
    for (let wave = 0; wave < 5; wave++) {
      const flower = document.createElement("img");
      flower.src = "./fotos-videos/girasol.png";
      flower.alt = "";
      flower.style.setProperty("--x", ((column + .2 + Math.random() * .6) / columns * 100) + "%");
      flower.style.setProperty("--rest-y", ((wave + .5) * 20) + "%");
      flower.style.setProperty("--delay", (wave * 1.25 + Math.random() * .6) + "s");
      flower.style.setProperty("--duration", (6 + Math.random() * 2) + "s");
      flower.style.setProperty("--tilt", (Math.random() * 36 - 18) + "deg");
      overlay.append(flower);
    }
  }
  document.body.append(overlay);
});
function playAudio(){
  audio.play().catch(error=>{
    if(error.name!=="AbortError")status.textContent="No se pudo reproducir la música automáticamente. Podés tocar el botón Música.";
  });
}
function selectTrack(next){
  if(track===next)return;
  audio.pause();
  track=next;
  audio.src=soundtrack[next];
  audio.loop=next==="intro";
}
music.addEventListener("click",()=>{
  if(audio.paused){musicEnabled=true;playAudio();}
  else{musicEnabled=false;audio.pause();}
});
for(let i=0;i<115;i++){
  const s=document.createElement("i"); s.className="star";
  const size=1+Math.random()*2;
  Object.assign(s.style,{left:Math.random()*100+"%",top:Math.random()*100+"%",width:size+"px",height:size+"px"});
  s.style.setProperty("--d",2+Math.random()*5+"s");s.style.setProperty("--delay",-Math.random()*8+"s");
  document.querySelector("#stars").append(s);
}
const gallery = document.querySelector("#gallery");
const frame = gallery.querySelector(".carousel-frame");
const count = gallery.querySelector(".carousel-count");
const dialog = document.querySelector("#photo-dialog");
const fullPhoto = dialog.querySelector("img");
let currentMedia = 0, touchStart = null;
let activeGalleryVideo = null;
let resumeSoundtrack = false;

function restoreSoundtrack(video) {
  if (activeGalleryVideo !== video || !video) return;
  activeGalleryVideo = null;
  music.disabled = false;
  if (resumeSoundtrack && musicEnabled) playAudio();
  resumeSoundtrack = false;
}

function stopVideo() {
  const video = frame.querySelector("video");
  if (!video) return;
  video.pause();
  restoreSoundtrack(video);
}
function renderMedia(index){
  stopVideo();
  currentMedia=(index+mediaFiles.length)%mediaFiles.length;
  const file=mediaFiles[currentMedia];
  const src="./fotos-videos/"+encodeURIComponent(file);
  const isVideo=/\.(mp4|webm|ogg|mov)$/i.test(file);
  const item=document.createElement(isVideo?"video":"img");
  item.src=src;
  if(isVideo){
    item.controls=true;item.playsInline=true;item.preload="metadata";
    item.setAttribute("aria-label","Video de nuestros recuerdos");
    item.addEventListener("play", () => {
      if (step !== 2 || item.parentElement !== frame || item.paused || activeGalleryVideo === item) return;
      activeGalleryVideo = item;
      resumeSoundtrack = !audio.paused;
      music.disabled = true;
      audio.pause();
    });
    item.addEventListener("pause", () => {
      if (item.paused) restoreSoundtrack(item);
    });
    item.addEventListener("ended", () => {
      restoreSoundtrack(item);
      if (file === "ultimo.mp4" && step === 2 && item.parentElement === frame) {
        document.querySelector("#memories-next").hidden = false;
      }
    });
    item.addEventListener("error", () => restoreSoundtrack(item));
  }else{
    item.alt="Fotografía de nuestros recuerdos "+(currentMedia+1);
    item.tabIndex=0;item.setAttribute("role","button");
    item.setAttribute("aria-label",item.alt+". Ampliar");
    const zoom=()=>{fullPhoto.src=src;fullPhoto.alt=item.alt;dialog.showModal();};
    item.addEventListener("click",zoom);
    item.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();zoom();}});
  }
  item.addEventListener("error",()=>{const message=document.createElement("p");message.textContent="No se pudo cargar este recuerdo.";frame.replaceChildren(message);});
  frame.replaceChildren(item);
  count.textContent=(currentMedia+1)+" / "+mediaFiles.length+" · "+(isVideo?"Video":"Foto");
  const hint=gallery.querySelector(".carousel-hint");
  hint.textContent=file==="ultimo.mp4"?"CANTANDO ESTA CANCION SOLO VOS ESTAS EN MI CABEZA":isVideo?"Tocá reproducir para revivir este momento.":"Tocá la foto para ampliarla.";
  hint.style.color=file==="ultimo.mp4"?"var(--gold)":"";
  hint.style.fontWeight=file==="ultimo.mp4"?"700":"";
  hint.style.fontSize=file==="ultimo.mp4"?"15px":"";
}
gallery.querySelector(".carousel-prev").addEventListener("click",()=>renderMedia(currentMedia-1));
gallery.querySelector(".carousel-next").addEventListener("click",()=>renderMedia(currentMedia+1));
gallery.addEventListener("keydown",e=>{
  if(e.target.tagName==="VIDEO")return;
  if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();renderMedia(currentMedia+(e.key==="ArrowLeft"?-1:1));}
});
frame.addEventListener("touchstart",e=>{if(e.target.tagName!=="VIDEO")touchStart=[e.changedTouches[0].clientX,e.changedTouches[0].clientY];},{passive:true});
frame.addEventListener("touchend",e=>{
  if(!touchStart)return;
  const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];
  touchStart=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)renderMedia(currentMedia+(dx<0?1:-1));
},{passive:true});
frame.addEventListener("touchcancel",()=>{touchStart=null;});
dialog.querySelector("button").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener("close",()=>{fullPhoto.removeAttribute("src");frame.querySelector("img")?.focus();});
renderMedia(0);
function show(index, focus=true){
  if(index!==2)stopVideo();
  if (index === 0) {
    document.querySelector("#memories-next").hidden = true;
    sunflowerFinaleShown = false;
    document.querySelector("#sunflower-finale")?.remove();
  }
  if(index!==7){document.querySelector("#yesVideo").pause();}
  step=index; chapters.forEach((el,i)=>{el.hidden=i!==index;});
  back.hidden=index===0||index===7;
  progress.replaceChildren();
  for(let i=0;i<7;i++){const dot=document.createElement("span");if(i===Math.min(index,6))dot.className="current";progress.append(dot);}
  progress.setAttribute("aria-label","Parte "+(Math.min(index,6)+1)+" de 7");
  if(index!==7)document.querySelector("#particles").replaceChildren();
  window.scrollTo(0,0);
  if(focus)chapters[index].querySelector("h1,h2").focus({preventScroll:true});
}
document.querySelectorAll(".next").forEach(button=>button.addEventListener("click",()=>{if(step===0&&musicEnabled)playAudio();show(step+1);}));
back.addEventListener("click",()=>show(step-1));
const envelope=document.querySelector("#envelope"),letter=document.querySelector("#letter");
envelope.addEventListener("click",()=>{letter.hidden=!letter.hidden;envelope.setAttribute("aria-expanded",String(!letter.hidden));envelope.querySelector("small").textContent=letter.hidden?"TOCÁ PARA ABRIR":"CERRAR CARTA";});
const results={
 yes:["¡UNA ESTRELLA MÁS!","♡","¡Hoy empieza una nueva historia!","Gracias por elegirme, Gabito. Que nunca nos falten las risas, las comidas, los mates, los teres y las ganas de seguir construyendo juntos."],
 time:["SE CANCELÓ LA ÓRBITA ROMÁNTICA (POR AHORA)","🥲","Mi corazón acaba de poner música triste.","Bueno, le voy a preparar un tereré a mi corazoncito. Tomate el tiempo que necesites, Gabito. No hace falta responder ahora. ♡"]
};
function celebrate(){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const holder=document.querySelector("#particles");holder.replaceChildren();
 for(let i=0;i<65;i++){const el=document.createElement("i");el.className="particle";el.textContent=["✦","♡","✧","♥","🌻"][i%5];el.style.left=Math.random()*100+"%";el.style.fontSize=12+Math.random()*23+"px";el.style.setProperty("--duration",3+Math.random()*3+"s");el.style.setProperty("--drift",(-70+Math.random()*140)+"px");el.style.animationDelay=Math.random()*1.6+"s";holder.append(el);}
 setTimeout(()=>holder.replaceChildren(),8000);
}
const timeButton=document.querySelector('[data-answer="time"]');
const yesVideo=document.querySelector("#yesVideo");
yesVideo.addEventListener("play",()=>{audio.pause();music.hidden=true;});
yesVideo.addEventListener("ended",()=>{
  if(step!==7||yesVideo.hidden)return;
  selectTrack("finale");
  music.hidden=false;
  if(musicEnabled)playAudio();
});

let dodges=0;
function resetAnswers(){audio.pause();selectTrack("intro");if(audio.readyState)audio.currentTime=0;music.hidden=false;dodges=0;timeButton.style.transform="";yesVideo.pause();yesVideo.hidden=true;yesVideo.removeAttribute("src");yesVideo.load();}
function dodge(){
 const shift=Math.min(64,Math.max(22,(window.innerWidth-timeButton.offsetWidth-36)/2));
 const positions=[[shift,13],[-shift,-10],[shift,24],[-shift,20],[shift,-12]];
 if(dodges>=positions.length)return false;
 const [x,y]=positions[dodges++];
 timeButton.style.transform="translate("+x+"px,"+y+"px)";
 return true;
}
document.querySelectorAll(".answer").forEach(btn=>btn.addEventListener("click",e=>{
 const key=btn.dataset.answer;
 if(key==="time"&&dodge())return;
 const [label,mark,title,copy]=results[key];
 document.querySelector("#resultLabel").textContent=label;document.querySelector("#resultMark").textContent=mark;document.querySelector("#resultTitle").textContent=title;document.querySelector("#resultText").textContent=copy;
 yesVideo.hidden=key!=="yes";
 show(7);
 if(key==="yes"){
   celebrate();audio.pause();music.hidden=true;
   yesVideo.src="./fotos-videos/DIJO-SI.mp4";
   yesVideo.play().catch(()=>{});
 }
}));
document.querySelector("#restart").addEventListener("click",()=>{resetAnswers();letter.hidden=true;envelope.setAttribute("aria-expanded","false");envelope.querySelector("small").textContent="TOCÁ PARA ABRIR";show(0);});
show(0,false);
