const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
let remoteTasks = [];
app.get("/",(req,res)=>res.send("API de Mi Lista de Tareas funcionando."));
app.get("/api/info",(req,res)=>res.json({
  message:"Información recibida desde el servidor. La API está funcionando.",
  serverTime:new Date().toISOString(),
  service:"Mi Lista de Tareas API"
}));
app.get("/api/view",(req,res)=>{
  const time = new Date().toLocaleString("es-MX");
  res.type("html").send(`<div><strong>Vista generada desde el servidor</strong><p>El servidor está activo. Fecha y hora: ${time}</p><p>Este contenido fue construido en el backend y enviado al navegador.</p></div>`);
});
app.get("/api/tasks",(req,res)=>res.json(remoteTasks));
app.post("/api/tasks",(req,res)=>{
  const text = String(req.body.text || "").trim();
  if(!text) return res.status(400).json({error:"La tarea no puede estar vacía."});
  const task={id:Date.now(),text,createdAt:new Date().toISOString()};
  remoteTasks.unshift(task);
  res.status(201).json(task);
});
app.listen(PORT,()=>console.log(`Servidor iniciado en el puerto ${PORT}`));
