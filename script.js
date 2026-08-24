const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".header nav");
toggle?.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll(".header nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
