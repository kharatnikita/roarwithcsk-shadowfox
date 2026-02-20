// Mobile Menu
function toggleMenu() {
  document.getElementById("nav-links").classList.toggle("active");
}

// Scroll to players
function scrollToPlayers(){
  document.getElementById("players").scrollIntoView();
}

// Dark Mode
function toggleDark(){
  document.body.classList.toggle("dark");
}

// Fan Poll
function vote(player){
  document.getElementById("result").innerText =
    "You voted for " + player + " 💛";
}

// Modal
function openModal(name, role){
  document.getElementById("modal").style.display="flex";
  document.getElementById("modalName").innerText=name;
  document.getElementById("modalRole").innerText=role;
}

function closeModal(){
  document.getElementById("modal").style.display="none";
}

// Countdown Timer
const matchDate = new Date("April 20, 2026 19:30:00").getTime();

setInterval(function(){
  const now = new Date().getTime();
  const distance = matchDate - now;

  const days = Math.floor(distance/(1000*60*60*24));
  const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
  const minutes = Math.floor((distance%(1000*60*60))/(1000*60));

  document.getElementById("countdown").innerHTML =
    days+"d "+hours+"h "+minutes+"m ";
},1000);

// Animated Counter
const counters = document.querySelectorAll(".counter");
counters.forEach(counter=>{
  counter.innerText="0";
  const update = ()=>{
    const target = +counter.getAttribute("data-target");
    const c = +counter.innerText;
    const increment = target/200;
    if(c < target){
      counter.innerText = Math.ceil(c+increment);
      setTimeout(update,10);
    } else {
      counter.innerText = target;
    }
  };
  update();
});
