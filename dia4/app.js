// ===== Elementos del DOM =====
const botonBorrar = document.querySelector('#borrar');
const botonBorrarCompletadas = document.querySelector('#borrar-completadas');
const listaTareas = document.querySelector('#lista-tareas');
const inputTarea = document.querySelector('#nueva-tarea');
const aviso = document.querySelector('#aviso');
const formularioTarea = document.querySelector('#form-tarea');
const contadorPendientes = document.querySelector('#contador-pendientes');

// ===== Estado =====
let tareas = [];
let siguienteId = 1;

// ===== Pruebas ====

// ===== Funciones =====
function agregarTarea(evento){
    evento.preventDefault();
    const textoTareaNueva = inputTarea.value.trim();
    if(textoTareaNueva === ''){
        aviso.textContent = 'No puedes añadir tareas vacías.';
    } else {
        const nuevaTarea = {
            id: siguienteId,
            texto: textoTareaNueva,
            completada: false,
        };
        siguienteId++;
        aviso.textContent = '';
        inputTarea.value = '';
        tareas = [...tareas, nuevaTarea];
        renderizarTareas();
    }

    inputTarea.focus();
}

function eliminarTarea(idTarea){
    tareas = tareas.filter(tarea => tarea.id !== idTarea);
    renderizarTareas();
}

function alternarCompletada(idTarea){
    tareas = tareas.map(tarea => {
        if (tarea.id === idTarea) {
            return { ...tarea, completada: !tarea.completada };
        }
        return tarea;
    });
    renderizarTareas();
}

function borrarTodo(){
    tareas = [];
    renderizarTareas();
}

function borrarCompletadas(){
    tareas = tareas.filter(tarea => !tarea.completada);
    renderizarTareas();
}

function renderizarTareas(){
    listaTareas.replaceChildren();
    for(const tarea of tareas){
        const elementoTarea = document.createElement('li');
        elementoTarea.className = 'tarea';
        elementoTarea.textContent = tarea.texto;
        if(tarea.completada){
            elementoTarea.classList.add('completada');
        }
        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = '✕';
        botonEliminar.type = 'button';
        botonEliminar.addEventListener("click", () => eliminarTarea(tarea.id));
        const botonCompletar = document.createElement('button');
        botonCompletar.textContent = '✓';
        botonCompletar.type = 'button';
        botonCompletar.addEventListener("click", () => alternarCompletada(tarea.id));
        elementoTarea.append(botonEliminar);
        elementoTarea.append(botonCompletar);
        listaTareas.append(elementoTarea);
    }
    const porCompletar = tareas.filter(tarea => !tarea.completada).length;
    const completadas = tareas.filter(tarea => tarea.completada).length;
    botonBorrarCompletadas.disabled = completadas === 0;
    contadorPendientes.textContent = `Tienes ${porCompletar} ${porCompletar === 1 ? "tarea pendiente": "tareas pendientes"}.`;
}

// ===== Eventos =====
formularioTarea.addEventListener("submit", agregarTarea);
botonBorrar.addEventListener("click", borrarTodo);
botonBorrarCompletadas.addEventListener("click", borrarCompletadas);

// ==== Inicio ====
renderizarTareas();