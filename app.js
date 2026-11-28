// Cambia esta dirección por la URL pública de tu backend después de desplegarlo.
const API_BASE = "https://practica-2-mi-lista-de-tareas.onrender.com/";
const STORAGE_KEY = "mis_tareas_practica2";
const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#taskList");
const empty = document.querySelector("#emptyState");
const counter = document.querySelector("#counter");
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveLocal(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function render(){
  list.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");
    const check = document.createElement("input");
    check.type = "checkbox"; check.checked = task.done;
    check.setAttribute("aria-label","Marcar tarea como completada");
    check.addEventListener("change", () => { task.done = check.checked; saveLocal(); render(); });
    const label = document.createElement("span"); label.textContent = task.text;
    const del = document.createElement("button"); del.className = "delete"; del.textContent = "Eliminar";
    del.addEventListener("click", () => { tasks = tasks.filter(t => t.id !== task.id); saveLocal(); render(); });
    li.append(check,label,del); list.append(li);
  });
  const pending = tasks.filter(t => !t.done).length;
  counter.textContent = `${pending} pendiente${pending===1?"":"s"}`;
  empty.classList.toggle("hidden", tasks.length > 0);
}
form.addEventListener("submit", async e => {
  e.preventDefault(); const text = input.value.trim(); if(!text) return;
  const task = {id: Date.now(), text, done:false};
  tasks.unshift(task); saveLocal(); render(); input.value = "";
  // Se intenta enviar al servidor. Si no hay conexión, la tarea permanece guardada localmente.
  try { await fetch(`${API_BASE}/api/tasks`, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text})}); }
  catch(err){ console.info("Sin conexión con el servidor; la tarea quedó guardada localmente."); }
});
document.querySelector("#clearDoneBtn").addEventListener("click",()=>{tasks=tasks.filter(t=>!t.done);saveLocal();render();});

async function loadRemote(){
  const target = document.querySelector("#remoteInfo");
  try{
    const response = await fetch(`${API_BASE}/api/view`, {cache:"no-store"});
    if(!response.ok) throw new Error("Respuesta no válida");
    // El HTML de esta sección es generado por el backend y recibido desde el servidor.
    target.innerHTML = await response.text();
    document.querySelector("#serverMessage").textContent = "Conectado con el servidor.";
  }catch(e){
    target.textContent = "No se pudo consultar el servidor. Puedes seguir usando tus tareas guardadas en este dispositivo.";
    document.querySelector("#serverMessage").textContent = "Modo local disponible.";
  }
}
document.querySelector("#refreshRemoteBtn").addEventListener("click",loadRemote);

document.querySelector("#notifyBtn").addEventListener("click",async()=>{
  const message = document.querySelector("#deviceMessage");
  if(!("Notification" in window)){message.textContent="Este navegador no permite notificaciones.";return;}
  const permission = await Notification.requestPermission();
  if(permission==="granted"){
    new Notification("Mi Lista de Tareas",{body:"¡No olvides revisar tus actividades!"});
    message.textContent="Notificación de prueba enviada.";
  }else message.textContent="No se concedió el permiso para notificaciones.";
});

document.querySelector("#locationBtn").addEventListener("click",()=>{
  const message = document.querySelector("#deviceMessage");
  if(!("geolocation" in navigator)){message.textContent="La ubicación no está disponible en este navegador.";return;}
  navigator.geolocation.getCurrentPosition(
    pos=>{message.textContent=`Ubicación obtenida: latitud ${pos.coords.latitude.toFixed(4)}, longitud ${pos.coords.longitude.toFixed(4)}.`;},
    err=>{message.textContent="No se pudo obtener la ubicación. Revisa los permisos del navegador.";},
    {enableHighAccuracy:true,timeout:10000}
  );
});

if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(console.error));}
render(); loadRemote();
setTimeout(()=>{document.querySelector("#splash").classList.add("hidden");document.querySelector("#home").classList.remove("hidden");},1400);
