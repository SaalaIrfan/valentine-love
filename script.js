let giftHistory = [];
let currentGift = null;

const music = document.getElementById("bgMusic");
const toggle = document.getElementById("musicToggle");

let musicStarted = false;

/* 🔥 start music on FIRST REAL USER ACTION */
function startMusic(){
  if(!musicStarted){
    music.volume = 0.3;
    music.play().then(()=>{
      musicStarted = true;
      toggle.innerText = "🔊";
    }).catch(()=>{});
  }
}

/* 🔊 toggle button */
toggle.addEventListener("click",(e)=>{
  e.stopPropagation(); // important

  if(music.paused){
    music.play();
    toggle.innerText = "🔊";
  }else{
    music.pause();
    toggle.innerText = "🔇";
  }
});




let pageHistory = ["page1"];

/* HIDE ALL PAGES */
function hideAll(){
  document.querySelectorAll(".page")
    .forEach(p => p.classList.add("d-none"));
}


/* SHOW PAGE WITH HISTORY */
function showPage(pageId){
  hideAll();
  document.getElementById(pageId).classList.remove("d-none");

  // ❌ giftPage repeatedly add cheyyaruthu
  if(
    pageHistory[pageHistory.length - 1] !== pageId &&
    pageId !== "giftPage"
  ){
    pageHistory.push(pageId);
  }
}


/* RESTART */
function restart(){
  pageHistory = ["page1"];
  showPage("page1");
}

/* YES / NO */
function yes(){
  startMusic();      // 🎵 music start
  showPage("yesPage");
}


function no(){
  showPage("noPage");
}

function openThankYou(){
  showPage("thankYouPage");
}


/* ESCAPE NO BUTTON */
function escapeNo(){
  const btn = document.getElementById("noEscapeBtn");
  const parent = document.getElementById("page1");

  const maxX = parent.offsetWidth - btn.offsetWidth;
  const maxY = parent.offsetHeight - btn.offsetHeight;

  btn.style.position = "absolute";
  btn.style.left = Math.random() * maxX + "px";
  btn.style.top = Math.random() * maxY + "px";
}

/* HEARTS BACKGROUND */
const heartsContainer = document.querySelector(".hearts-bg");
const emojis = ["💖","💕","💘","💞","💓","❤️","😍","🥰","😘","💑","💏","🌹","💋","✨"];

for(let i=0;i<35;i++){
  const span = document.createElement("span");
  span.innerText = emojis[Math.floor(Math.random()*emojis.length)];
  span.style.left = Math.random()*100+"vw";
  span.style.animationDuration = (10+Math.random()*15)+"s";
  span.style.fontSize = (18+Math.random()*20)+"px";
  span.style.opacity = 0.3 + Math.random()*0.6;
  heartsContainer.appendChild(span);
}

/* GIFT PAGE */
function gift(num){

  // giftPage first time only history-il add cheyyu
  if(pageHistory[pageHistory.length - 1] !== "giftPage"){
    pageHistory.push("giftPage");
    giftHistory = []; // fresh gift journey
  }

  // gift state history
  giftHistory.push(num);
  currentGift = num;

  showPage("giftPage");

  const giftPage = document.getElementById("giftPage");
  const text = document.getElementById("giftText");
  const img = document.getElementById("giftImage");
  const qr = document.getElementById("qr");
  const loveBtn = document.getElementById("loveBtn");
  const loveDecor = document.getElementById("loveDecor");
  const nextGiftBtn = document.getElementById("nextGiftBtn");
  const nextGift3Btn = document.getElementById("nextGift3Btn");
  const afterSong = document.getElementById("afterSong");

  // RESET
  giftPage.classList.remove("show-sides");
  img.classList.add("d-none");
  qr.classList.add("d-none");
  loveBtn.classList.add("d-none");
  loveDecor.classList.add("d-none");
  nextGiftBtn.classList.add("d-none");
  nextGift3Btn.classList.add("d-none");
  afterSong.classList.add("d-none");

  // 🎁 GIFT 1
  if(num === 1){
    giftPage.classList.add("show-sides");
    text.innerText = "🌹 You are the best part of my life";
    img.src = "images/1 (2).webp";
    img.classList.remove("d-none");
    nextGiftBtn.classList.remove("d-none");
  }

  // 🎁 GIFT 2
  if(num === 2){
    text.innerText = "💌 I will always love you, no matter what";
    img.src = "images/2.png";
    img.classList.remove("d-none");
    loveBtn.classList.remove("d-none");
    loveDecor.classList.remove("d-none");
    nextGift3Btn.classList.remove("d-none");
  }

  // 🎁 GIFT 3
  if(num === 3){
    text.innerText = "🎶 A song for you";
    qr.classList.remove("d-none");
    afterSong.classList.remove("d-none");
  }
}


/* OPEN PHOTOS */
function openPhotos(){
  showPage("photosPage");
}

/* BACK BUTTON – PERFECT FIX */
function back(){

  // 👈 If inside giftPage & multiple gifts visited
  if(
    pageHistory[pageHistory.length - 1] === "giftPage" &&
    giftHistory.length > 1
  ){
    giftHistory.pop(); // remove current gift
    const prevGift = giftHistory[giftHistory.length - 1];
    gift(prevGift); // go to previous gift
    return;
  }

  // 👈 normal page back
  if(pageHistory.length > 1){
    pageHistory.pop();
    const prevPage = pageHistory[pageHistory.length - 1];
    hideAll();
    document.getElementById(prevPage).classList.remove("d-none");
  }
}

