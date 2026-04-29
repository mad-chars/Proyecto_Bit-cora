const nombre = document.getElementById("nombre");
const grupo = document.getElementById("grupo");
const fecha = document.getElementById("fecha");
const introduccion = document.getElementById("introduccion");
const conclusion = document.getElementById("conclusion");

const actividades = [];
for (let i = 1; i <= 5; i++) {
  actividades.push({
    actividad: document.getElementById(`actividad${i}`),
    descripcion: document.getElementById(`descripcion${i}`),
    resultado: document.getElementById(`resultado${i}`)
  });
}

const salida = document.getElementById("salida");

const btnGuardar = document.getElementById("btnGuardar");
const btnConsultar = document.getElementById("btnConsultar");

// Funcionalidad de acordeones
const activityHeaders = document.querySelectorAll(".activity-header");
activityHeaders.forEach((header, index) => {
  header.addEventListener("click", (e) => {
    // Si hace click en el input, no colapsar
    if (e.target.classList.contains("activity-input-title")) {
      e.stopPropagation();
      return;
    }
    
    const activityItem = header.parentElement;
    
    // Cerrar todos los demás
    document.querySelectorAll(".activity-item").forEach(item => {
      if (item !== activityItem) {
        item.classList.remove("active");
      }
    });
    
    // Alternar el actual
    activityItem.classList.toggle("active");
  });
});

function obtenerDatos() {
  const acts = actividades.map(act => ({
    actividad: act.actividad.value,
    descripcion: act.descripcion.value,
    resultado: act.resultado.value
  }));
  return {
    nombre: nombre.value,
    grupo: grupo.value,
    fecha: fecha.value,
    introduccion: introduccion.value,
    actividades: acts,
    conclusion: conclusion.value
  };
}

btnGuardar.addEventListener("click", async () => {

  const datos = obtenerDatos();

  try {
    await addDoc(collection(db, "bitacoras"), datos);
    alert("Guardado en Firebase");
  } catch (e) {
    alert("Error");
    console.log(e);
  }
});

btnConsultar.addEventListener("click", async () => {

  salida.textContent = "Cargando...\n";

  const querySnapshot = await getDocs(collection(db, "bitacoras"));

  let texto = "";

  querySnapshot.forEach((doc) => {
    const d = doc.data();

    texto += `Nombre: ${d.nombre}\nGrupo: ${d.grupo}\nFecha: ${d.fecha}\nIntroducción: ${d.introduccion || ""}\n`;

    if (d.actividades) {
      d.actividades.forEach((act, index) => {
        texto += `Actividad ${index + 1}: ${act.actividad}\nDescripción: ${act.descripcion}\nResultado: ${act.resultado}\n`;
      });
    }

    texto += `Conclusión: ${d.conclusion}\n\n`;
  });

  salida.textContent = texto;
});
