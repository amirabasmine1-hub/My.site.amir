/* ===========================
   Amir Gamer Website
   SCRIPT.JS
   PART 1
=========================== */

/* ---------- Loading ---------- */

window.addEventListener("load",()=>{

const loading=document.getElementById("loading");

setTimeout(()=>{

loading.style.opacity="0";
loading.style.visibility="hidden";

},1200);

});

/* ---------- Particles ---------- */

if(typeof particlesJS!=="undefined"){

particlesJS("particles-js",{

particles:{

number:{
value:90,
density:{
enable:true,
value_area:900
}
},

color:{
value:"#00d9ff"
},

shape:{
type:"circle"
},

opacity:{
value:.5
},

size:{
value:3
},

line_linked:{
enable:true,
distance:150,
color:"#00d9ff",
opacity:.35,
width:1
},

move:{
enable:true,
speed:2
}

},

interactivity:{

detect_on:"canvas",

events:{

onhover:{
enable:true,
mode:"grab"
},

onclick:{
enable:true,
mode:"push"
}

},

modes:{

grab:{
distance:180
},

push:{
particles_nb:4
}

}

},

retina_detect:true

});

}

/* ---------- Toast ---------- */

function showToast(text){

alert(text);

}

/* ---------- Buttons ---------- */

document.querySelectorAll(".joinBtn").forEach(btn=>{

btn.addEventListener("click",()=>{

showToast("به‌زودی لینک کانال روبیکا اضافه می‌شود.");

});

});

document.querySelectorAll(".downloadBtn").forEach(btn=>{

btn.addEventListener("click",()=>{

showToast("دانلود به‌زودی فعال می‌شود.");

});

});

console.log("✅ Amir Gamer Website Loaded");
/* ===========================
   SCRIPT.JS
   PART 2
=========================== */

/* ---------- Menu ---------- */

const menuBtn=document.getElementById("menuBtn");

const nav=document.querySelector("nav");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

nav.classList.toggle("active");

});

}

/* ---------- Scroll Animation ---------- */

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.2});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(60px)";

card.style.transition=".6s";

observer.observe(card);

});

/* ---------- Header Shadow ---------- */

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 0 25px rgba(0,217,255,.4)";

}else{

header.style.boxShadow="none";

}

});

/* ---------- Ripple ---------- */

document.querySelectorAll("button").forEach(button=>{

button.style.position="relative";

button.style.overflow="hidden";

button.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const size=Math.max(button.clientWidth,button.clientHeight);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.position="absolute";

ripple.style.left=e.offsetX-size/2+"px";

ripple.style.top=e.offsetY-size/2+"px";

ripple.style.borderRadius="50%";

ripple.style.background="rgba(255,255,255,.35)";

ripple.style.animation="ripple .6s linear";

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

console.log("✅ Script Part 2 Loaded");
/* ===========================
   SCRIPT.JS
   PART 3
=========================== */

/* ---------- Counter ---------- */

const counters=document.querySelectorAll(".counter");

const speed=80;

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const inc=Math.ceil(target/speed);

if(count<target){

counter.innerText=count+inc;

setTimeout(update,25);

}else{

counter.innerText=target;

}

};

update();

});

/* ---------- Back To Top ---------- */

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ---------- Welcome ---------- */

setTimeout(()=>{

showToast("🎮 به سایت Amir Gamer خوش آمدید!");

},1500);

console.log("✅ Script Part 3 Loaded");
const observer=new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
});

document.querySelectorAll(".card").forEach(card=>{
observer.observe(card);
});
