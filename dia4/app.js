// ===== Elementos del DOM =====
const botonAgregar = document.querySelector('#agregar');
const botonBorrar = document.querySelector('#borrar');
const listaTareas = document.querySelector('#lista-tareas');
const inputTarea = document.querySelector('#nueva-tarea');
const aviso = document.querySelector('#aviso');

// ===== Estado =====

// ===== Pruebas ====

// ===== Funciones =====

function agregarTarea(){
    const textoTareaNueva = inputTarea.value.trim();
    if(textoTareaNueva === ''){
        aviso.textContent = 'No puedes añadir tareas vacías.';
    } else {
        const elementoTareaNueva = document.createElement('li');
        elementoTareaNueva.textContent = textoTareaNueva;
        elementoTareaNueva.classList.add('tarea');
        listaTareas.append(elementoTareaNueva);
        aviso.textContent = '';
        inputTarea.value = '';
    }

    inputTarea.focus();

}

function borrarTodo(){
    const elementosTareas = document.querySelectorAll('.tarea');
    elementosTareas.forEach(tarea => tarea.remove());
}

// ===== Eventos =====
botonAgregar.addEventListener("click", agregarTarea);
botonBorrar.addEventListener("click", borrarTodo);