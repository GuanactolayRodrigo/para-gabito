"use strict";
// Después de revisar tus fotos, reemplazá cada src vacío por una ruta relativa.
const photos = [
  {src:"", alt:"Un recuerdo de nuestra historia", caption:"Una de nuestras primeras estrellas"},
  {src:"", alt:"Un momento compartido", caption:"Un ratito juntos"},
  {src:"", alt:"Un recuerdo de comidas, mates o teres", caption:"Nuestros pequeños rituales"},
  {src:"", alt:"Otro momento especial juntos", caption:"Un pedacito de nosotros"}
];
// Opcional: poné aquí solamente la ruta de un archivo autorizado, ej. ./assets/musica/supernatural.mp3.
const authorizedAudio = "";
const chapters = [...document.querySelectorAll(".chapter")];
const progress = document.querySelector("#progress");
const back = document.querySelector("#back");
const music = document.querySelector("#music");
const status = document.querySelector("#musicStatus");
let step = 0, audio = null;
if (authorizedAudio) {
  audio = new Audio(authorizedAudio); audio.loop = true; audio.volume = .45;
  music.hidden = false;
  audio.addEventListener("play",()=>music.textContent="Ⅱ Pausar música");
  audio.addEventListener("pause",()=>music.textContent="♫ Música");
  music.addEventListener("click",()=>audio.paused?playAudio():audio.pause());
}
function playAudio(){if(audio) audio.play().catch(()=>{status.textContent="No se pudo reproducir la música. Podés intentar con el botón Música.";});}
for(let i=0;i<115;i++){
  const s=document.createElement("i"); s.className="star";
  const size=1+Math.random()*2;
  Object.assign(s.style,{left:Math.random()*100+"%",top:Math.random()*100+"%",width:size+"px",height:size+"px"});
  s.style.setProperty("--d",2+Math.random()*5+"s");s.style.setProperty("--delay",-Math.random()*8+"s");
  document.querySelector("#stars").append(s);
}
photos.forEach((photo)=>{
  const figure=document.createElement("figure");figure.className="photo";
  const frame=document.createElement("div");frame.className="frame";
  const placeholder=()=>{frame.replaceChildren(); frame.textContent="✧"; frame.setAttribute("aria-label","Espacio reservado para una foto");};
  if(photo.src){const img=document.createElement("img");img.src=photo.src;img.alt=photo.alt;img.loading="lazy";img.addEventListener("error",placeholder);frame.append(img);}else placeholder();
  const caption=document.createElement("figcaption");caption.textContent=photo.caption;
  figure.append(frame,caption);document.querySelector("#gallery").append(figure);
});
function show(index, focus=true){
  step=index; chapters.forEach((el,i)=>{el.hidden=i!==index;});
  back.hidden=index===0||index===5;
  progress.replaceChildren();
  for(let i=0;i<5;i++){const dot=document.createElement("span");if(i===Math.min(index,4))dot.className="current";progress.append(dot);}
  progress.setAttribute("aria-label","Parte "+(Math.min(index,4)+1)+" de 5");
  if(index!==5)document.querySelector("#particles").replaceChildren();
  window.scrollTo(0,0);
  if(focus)chapters[index].querySelector("h1,h2").focus({preventScroll:true});
}
document.querySelectorAll(".next").forEach(button=>button.addEventListener("click",()=>{if(step===0)playAudio();show(step+1);}));
back.addEventListener("click",()=>show(step-1));
const envelope=document.querySelector("#envelope"),letter=document.querySelector("#letter");
envelope.addEventListener("click",()=>{letter.hidden=!letter.hidden;envelope.setAttribute("aria-expanded",String(!letter.hidden));envelope.querySelector("small").textContent=letter.hidden?"TOCÁ PARA ABRIR":"CERRAR CARTA";});
const results={
 yes:["¡UNA ESTRELLA MÁS!","♡","¡Hoy empieza una nueva historia!","Gracias por elegirme, Gabito. Que nunca nos falten las risas, las comidas, los mates, los teres y las ganas de seguir construyendo juntos."],
 time:["A TU TIEMPO","☾","Tomate el tiempo que necesites.","No hace falta responder ahora. Gracias por leerme; lo importante es que puedas elegir con tranquilidad."],
 no:["GRACIAS POR TU SINCERIDAD","✧","Respeto lo que sentís.","Gracias por compartir este recorrido conmigo. Tu respuesta es válida y no tenés que darme ninguna explicación."]
};
function celebrate(){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const holder=document.querySelector("#particles");holder.replaceChildren();
 for(let i=0;i<65;i++){const el=document.createElement("i");el.className="particle";el.textContent=["✦","♡","✧","♥"][i%4];el.style.left=Math.random()*100+"%";el.style.fontSize=12+Math.random()*23+"px";el.style.setProperty("--duration",3+Math.random()*3+"s");el.style.setProperty("--drift",(-70+Math.random()*140)+"px");el.style.animationDelay=Math.random()*1.6+"s";holder.append(el);}
 setTimeout(()=>holder.replaceChildren(),8000);
}
document.querySelectorAll(".answer").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.answer;const [label,mark,title,copy]=results[key];
 document.querySelector("#resultLabel").textContent=label;document.querySelector("#resultMark").textContent=mark;document.querySelector("#resultTitle").textContent=title;document.querySelector("#resultText").textContent=copy;show(5);if(key==="yes")celebrate();
}));
document.querySelector("#restart").addEventListener("click",()=>{letter.hidden=true;envelope.setAttribute("aria-expanded","false");envelope.querySelector("small").textContent="TOCÁ PARA ABRIR";show(0);});
show(0,false);
