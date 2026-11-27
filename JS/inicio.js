const bienvenida = document.getElementById('bienvenido');
const cerrarSesion = document.getElementById('cerrarSesion');

const usuario = JSON.parse(
    localStorage.getItem('usuarioActivo')
);

if(!usuario){
    window.location.href = 'index.html';
} else{
    bienvenida.textContent = usuario.nombre;
}

cerrarSesion.addEventListener('click', function(){
    localStorage.removeItem('usuarioActivo');
    window.location.href = 'index.html';
});



// Formulario personalizado

let formulario = document.querySelector(".formulario");
let mensaje = document.querySelector(".mensaje");
let cuerpoTabla = document.querySelector(".cuerpoTabla");

// Traer lo que ya esta guardado, o una lista vacia
let registros = JSON.parse(localStorage.getItem("materias")) || [];

function validarNombreMateria() {
  const valor = formulario.elements.nombreMateria.value.trim();
  const error = document.getElementById("error-nombreMateria");
  error.textContent = valor === "" ? "El nombre de la materia es obligatorio" :
    valor.length < 5 ? "Escribe al menos 5 caracteres" : "";
  return valor.length >= 5;
}

function validarCodigoMateria() {
  const valor = formulario.elements.codigoMateria.value.trim();
  const error = document.getElementById("error-codigoMateria");
  error.textContent = valor === "" ? "El codigo es obligatorio" :
    valor.charAt(0) === "-" ? "El codigo no puede ser negativo" : "";
  return valor !== "" && valor.charAt(0) !== "-";
}

function validarArea() {
  const valor = formulario.elements.area.value.trim();
  const error = document.getElementById("error-area");
  error.textContent = valor === "" ? "El area es obligatoria" :
    valor.length < 3 ? "Escribe al menos 3 caracteres" : "";
  return valor.length >= 3;
}

function validarNivel() {
  const valor = formulario.elements.nivel.value.trim();
  const error = document.getElementById("error-nivel");
  error.textContent = valor === "" ? "El nivel es obligatorio" :
    valor.length < 2 ? "Escribe al menos 2 caracteres" : "";
  return valor.length >= 2;
}

function validarSemestre() {
  const valor = Number(formulario.elements.semestre.value);
  const error = document.getElementById("error-semestre");
  const vacio = formulario.elements.semestre.value === "";
  error.textContent = vacio ? "El semestre es obligatorio" :
    valor < 1 || valor > 12 || valor % 1 !== 0 ? "Debe ser un numero entero entre 1 y 12" : "";
  return !vacio && valor >= 1 && valor <= 12 && valor % 1 === 0;
}

function validarCreditos() {
  const valor = Number(formulario.elements.creditos.value);
  const error = document.getElementById("error-creditos");
  const vacio = formulario.elements.creditos.value === "";
  error.textContent = vacio ? "Los creditos son obligatorios" :
    valor < 1 || valor > 10 || valor % 1 !== 0 ? "Debe ser un numero entero entre 1 y 10" : "";
  return !vacio && valor >= 1 && valor <= 10 && valor % 1 === 0;
}

function validarIntensidadHoraria() {
  const valor = Number(formulario.elements.intensidadHoraria.value);
  const error = document.getElementById("error-intensidadHoraria");
  const vacio = formulario.elements.intensidadHoraria.value === "";
  error.textContent = vacio ? "La intensidad horaria es obligatoria" :
    valor < 1 || valor > 40 || valor % 1 !== 0 ? "Debe ser un numero entero entre 1 y 40" : "";
  return !vacio && valor >= 1 && valor <= 40 && valor % 1 === 0;
}

function validarModalidad() {
  const valor = formulario.elements.modalidad.value.trim();
  const error = document.getElementById("error-modalidad");
  error.textContent = valor === "" ? "La modalidad es obligatoria" :
    valor.length < 3 ? "Escribe al menos 3 caracteres" : "";
  return valor.length >= 3;
}

function validarJornada() {
  const valor = formulario.elements.jornada.value.trim();
  const error = document.getElementById("error-jornada");
  error.textContent = valor === "" ? "La jornada es obligatoria" :
    valor.length < 3 ? "Escribe al menos 3 caracteres" : "";
  return valor.length >= 3;
}

function validarDocente() {
  const valor = formulario.elements.docente.value.trim();
  const error = document.getElementById("error-docente");
  error.textContent = valor === "" ? "El nombre del docente es obligatorio" :
    valor.length < 3 ? "Escribe al menos 3 caracteres" : "";
  return valor.length >= 3;
}

function validarCorreoDocente() {
  const valor = formulario.elements.correoDocente.value.trim();
  const error = document.getElementById("error-correoDocente");
  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  error.textContent = valor === "" ? "El correo es obligatorio" :
    correoValido ? "" : "Escribe un correo valido";
  return valor !== "" && correoValido;
}

function validarPrograma() {
  const valor = formulario.elements.programa.value.trim();
  const error = document.getElementById("error-programa");
  error.textContent = valor === "" ? "El programa es obligatorio" :
    valor.length < 3 ? "Escribe al menos 3 caracteres" : "";
  return valor.length >= 3;
}

function validarAula() {
  const valor = formulario.elements.aula.value.trim();
  const error = document.getElementById("error-aula");
  error.textContent = valor === "" ? "El aula es obligatoria" : "";
  return valor !== "";
}

function validarHorario() {
  const valor = formulario.elements.horario.value.trim();
  const error = document.getElementById("error-horario");
  error.textContent = valor === "" ? "El horario es obligatorio" :
    valor.length < 3 ? "Escribe al menos 3 caracteres" : "";
  return valor.length >= 3;
}

function validarFechaInicio() {
  const valor = formulario.elements.fechaInicio.value;
  const error = document.getElementById("error-fechaInicio");
  error.textContent = valor === "" ? "Selecciona la fecha de inicio" : "";
  return valor !== "";
}

function validarFechas() {
  const inicio = formulario.elements.fechaInicio.value;
  const finalizacion = formulario.elements.fechaFinalizacion.value;
  const errorFinal = document.getElementById("error-fechaFinalizacion");

  if (!finalizacion) {
    errorFinal.textContent = "Selecciona la fecha de finalizacion";
    return false;
  }

  if (inicio && finalizacion && finalizacion <= inicio) {
    const texto = "La fecha de finalizacion debe ser posterior a la de inicio";
    errorFinal.textContent = texto;
    return false;
  }

  errorFinal.textContent = "";
  return true;
}

function validarFechaFinalizacion() {
  return validarFechas();
}

formulario.elements.nombreMateria.addEventListener("input", validarNombreMateria);
formulario.elements.codigoMateria.addEventListener("input", validarCodigoMateria);
formulario.elements.area.addEventListener("input", validarArea);
formulario.elements.nivel.addEventListener("input", validarNivel);
formulario.elements.semestre.addEventListener("input", validarSemestre);
formulario.elements.creditos.addEventListener("input", validarCreditos);
formulario.elements.intensidadHoraria.addEventListener("input", validarIntensidadHoraria);
formulario.elements.modalidad.addEventListener("input", validarModalidad);
formulario.elements.jornada.addEventListener("input", validarJornada);
formulario.elements.docente.addEventListener("input", validarDocente);
formulario.elements.correoDocente.addEventListener("input", validarCorreoDocente);
formulario.elements.programa.addEventListener("input", validarPrograma);
formulario.elements.aula.addEventListener("input", validarAula);
formulario.elements.horario.addEventListener("input", validarHorario);
formulario.elements.fechaInicio.addEventListener("input", function () {
  validarFechaInicio();
  validarFechaFinalizacion();
});
formulario.elements.fechaFinalizacion.addEventListener("input", validarFechaFinalizacion);

// Mostrar los datos en la tabla
function mostrarRegistros() {
  cuerpoTabla.innerHTML = "";

  for (let registro of registros) {
    let fila = document.createElement("tr");

    for (let campo in registro) {
      let celda = document.createElement("td");
      celda.textContent = registro[campo];
      fila.appendChild(celda);
    }

    cuerpoTabla.appendChild(fila);
  }
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mensaje.textContent = "";

  const nombreValido = validarNombreMateria();
  const codigoValido = validarCodigoMateria();
  const areaValida = validarArea();
  const nivelValido = validarNivel();
  const semestreValido = validarSemestre();
  const creditosValidos = validarCreditos();
  const intensidadValida = validarIntensidadHoraria();
  const modalidadValida = validarModalidad();
  const jornadaValida = validarJornada();
  const docenteValido = validarDocente();
  const correoValido = validarCorreoDocente();
  const programaValido = validarPrograma();
  const aulaValida = validarAula();
  const horarioValido = validarHorario();
  const fechaInicioValida = validarFechaInicio();
  const fechaFinalizacionValida = validarFechaFinalizacion();

  if (!nombreValido || !codigoValido || !areaValida || !nivelValido ||
      !semestreValido || !creditosValidos || !intensidadValida ||
      !modalidadValida || !jornadaValida || !docenteValido ||
      !correoValido || !programaValido || !aulaValida || !horarioValido ||
      !fechaInicioValida || !fechaFinalizacionValida) {
    return;
  }

  let datos = new FormData(formulario);
  let registro = {};

  for (const [campo, valor] of datos) {
    if (!valor.trim()) {
      mensaje.textContent = "Los campos no pueden contener solo espacios";
      return;
    }
    registro[campo] = valor.trim();
  }

  registro.fechaRegistro = new Date().toLocaleString("es-CO");

  // Guardar en localStorage
  registros.push(registro);
  localStorage.setItem("materias", JSON.stringify(registros));

  mensaje.textContent = "Registro guardado correctamente";
  formulario.reset();
  mostrarRegistros();
});

mostrarRegistros();