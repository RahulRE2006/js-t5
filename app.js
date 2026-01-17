const input = document.querySelector('.todo__input');
const btnAgregar = document.querySelector('.todo__add-btn');
const contenedorLista = document.querySelector('.todo__list');
const totalTareas = document.querySelector('.todo__total');
const tareasListas = document.querySelector('.todo__completed');

let listaTareas = [];
let contadorId = 0; 
function actualizarPantalla() {
  let html = '';
  for (let tarea of listaTareas) {
    html += `
      <div class="todo__item">
        <div class="todo__item-left">
            <span class="todo__id">${tarea.id}</span>
            <span style="${tarea.completada ? 'text-decoration: line-through' : ''}">
                ${tarea.nombre}
            </span>
        </div>

        <div class="todo__item-right">
            <input type="checkbox" ${tarea.completada ? 'checked' : ''} 
                   onclick="cambiarEstado(${tarea.id})">
            <button class="todo__delete-btn" onclick="eliminarTarea(${tarea.id})">
                X
            </button>
        </div>
      </div>
    `;
  }
  contenedorLista.innerHTML = html;
  actualizarContadores();
}
btnAgregar.addEventListener('click', () => {
  const texto = input.value.trim();
  
  if (texto == '') return;

  contadorId++; 
  listaTareas.push({
    id: contadorId,
    nombre: texto,
    completada: false
  });

  input.value = '';
  actualizarPantalla();
});
function eliminarTarea(id) {
  const indice = listaTareas.findIndex(t => t.id == id);
  listaTareas.splice(indice, 1);
  actualizarPantalla();
}
function cambiarEstado(id) {
  const indice = listaTareas.findIndex(t => t.id == id);
  listaTareas[indice].completada = !listaTareas[indice].completada;
  actualizarPantalla();
}
function actualizarContadores() {
  totalTareas.textContent = listaTareas.length;
  
  const filtradas = listaTareas.filter(t => t.completada);
  tareasListas.textContent = filtradas.length;
}