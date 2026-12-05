// Configura el WhatsApp que recibirá las confirmaciones: indicativo + número, solo dígitos.
const WHATSAPP_NUMBER = "3175521540";

const openButton = document.getElementById("openInvite");
openButton.addEventListener("click", () => {
  openButton.classList.add("opened");
  openButton.disabled = true;
  setTimeout(() => {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("page").classList.remove("hidden");
    window.scrollTo({top:0,behavior:"smooth"});
  }, 850);
});

const eventDate = new Date("2026-12-12T17:00:00-05:00").getTime();
function updateCountdown(){
  const distance = eventDate - Date.now();
  if(distance <= 0){
    ["days","hours","minutes","seconds"].forEach(id=>document.getElementById(id).textContent="0");
    return;
  }
  document.getElementById("days").textContent=Math.floor(distance/86400000);
  document.getElementById("hours").textContent=String(Math.floor(distance%86400000/3600000)).padStart(2,"0");
  document.getElementById("minutes").textContent=String(Math.floor(distance%3600000/60000)).padStart(2,"0");
  document.getElementById("seconds").textContent=String(Math.floor(distance%60000/1000)).padStart(2,"0");
}
updateCountdown();setInterval(updateCountdown,1000);

let guests=1;
const output=document.getElementById("guestCount");
document.getElementById("minus").addEventListener("click",()=>{guests=Math.max(1,guests-1);output.textContent=guests;});
document.getElementById("plus").addEventListener("click",()=>{guests=Math.min(20,guests+1);output.textContent=guests;});
document.querySelectorAll('input[name="attendance"]').forEach(radio=>radio.addEventListener("change",()=>{
  const yes=document.querySelector('input[name="attendance"]:checked').value.startsWith("Sí");
  document.getElementById("minus").disabled=!yes;document.getElementById("plus").disabled=!yes;
  if(!yes){guests=0;output.textContent="0";}else if(guests===0){guests=1;output.textContent="1";}
}));
document.getElementById("rsvpForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("guestName").value.trim();
  const attendance=document.querySelector('input[name="attendance"]:checked').value;
  const message=document.getElementById("message").value.trim();
  const lines=["Hola, confirmo mi respuesta para la Primera Comunión de Salomé.",`Nombre: ${name}`,`Respuesta: ${attendance}`,`Personas: ${attendance.startsWith("Sí")?guests:0}`,message?`Mensaje: ${message}`:""].filter(Boolean);
  document.getElementById("success").classList.remove("hidden");
  if(!/^\d{10,15}$/.test(WHATSAPP_NUMBER)){
    alert("Antes de publicar, configura el número de WhatsApp en script.js (variable WHATSAPP_NUMBER).");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\\n"))}`,"_blank","noopener");
});
