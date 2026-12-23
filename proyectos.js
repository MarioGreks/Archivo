// Edita esta lista para cambiar el archivo. Cada proyecto es un expediente.
// tipo: "web", "app", "trabajo" o "repo" (sirve para los filtros).
// imagen: opcional, una captura en img/ (por ejemplo "img/proyecto.jpg"). Sin ella sale un boceto de relleno.
// Pie de la foto: "Versión X" si hay version; si no, nota (opcional) o dominio.
// licencia: opcional, el nombre corto de la licencia del repositorio (MIT, GPL-3.0…); sale en la ficha.
// Fecha de la última subida (la actualiza /subir-archivo); sale en el pie.
window.ACTUALIZADO = "2026-12-23";
window.PROYECTOS = [
  {
    tipo: "app", version: "0.1.0", plataformas: ["Windows 10/11"],
    titulo: "English Trainer",
    resumen: "Practica inglés de B1 a C1 sin conexión: construye frases, repasa vocabulario y entrena lectura, escucha y escritura.",
    estado: "En desarrollo", licencia: "MIT",
    imagen: "img/english-trainer.svg", guia: "guias/english-trainer.pdf",
    enlaces: [
      { texto: "Descargar para Windows", href: "https://github.com/MarioGreks/english-trainer-app/releases/latest/download/English-Trainer-Setup.exe", principal: true, peso: "3,4 MB" },
      { texto: "Ver en GitHub", href: "https://github.com/MarioGreks/english-trainer-app" }
    ]
  },
  {
    tipo: "app", version: "1.7.0", plataformas: ["Android"],
    titulo: "Al Gramo",
    resumen: "Planifica el menú de la semana, haz la lista al gramo con precios reales, lee los tickets y comparte nevera y gasto con tu familia.",
    estado: "En desarrollo", licencia: "MIT",
    imagen: "img/algramo.svg", guia: "guias/algramo.pdf",
    enlaces: [
      { texto: "Descargar para Android", href: "https://github.com/MarioGreks/al-gramo/releases/latest/download/Al-Gramo.apk", principal: true, peso: "139 MB" },
      { texto: "Ver en GitHub", href: "https://github.com/MarioGreks/al-gramo" }
    ]
  },
  {
    tipo: "app", version: "0.9.1", plataformas: ["Windows 10/11"],
    titulo: "Proyecto Alejandría",
    resumen: "Crea tu segundo cerebro: un universo 3D de neuronas de conocimiento, con laboratorios de Python y una IA local que propone conexiones.",
    estado: "En desarrollo", licencia: "MIT",
    imagen: "img/alejandria.svg", guia: "guias/alejandria.pdf", video: "videos/alejandria-trailer.mp4",
    enlaces: [
      { texto: "Descargar", href: "https://github.com/MarioGreks/proyecto-alejandria/releases/latest/download/Proyecto-Alejandria-Setup.exe", principal: true, peso: "40,5 MB" },
      { texto: "Ver en GitHub", href: "https://github.com/MarioGreks/proyecto-alejandria" }
    ]
  },
  {
    tipo: "app", version: "1.11.1", plataformas: ["Windows 10/11"],
    titulo: "Netrunner Panel",
    resumen: "Despliega desde el borde un panel cyberpunk con agenda, correo, tiempo y notas; súmale widgets de escritorio y conexión con el móvil.",
    estado: "En desarrollo", licencia: "MIT",
    imagen: "img/netrunner.svg", guia: "guias/netrunner.pdf",
    enlaces: [
      { texto: "Descargar para Windows", href: "https://github.com/MarioGreks/netrunner-panel/releases/latest/download/Netrunner-Panel-Setup.exe", principal: true, peso: "8,4 MB" },
      { texto: "Ver en GitHub", href: "https://github.com/MarioGreks/netrunner-panel" }
    ]
  }
];
