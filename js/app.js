document.addEventListener('DOMContentLoaded', function() {
const recetas = [
{ nombre: "Paella", ingredientes: ["arroz", "pollo", "marisco"] },
{ nombre: "Tortilla de patatas", ingredientes: ["huevos", "patatas", "cebolla"]
},
{ nombre: "Gazpacho", ingredientes: ["tomate", "pepino", "pimiento"] }
];

// Cargar recetas iniciales
cargarRecetas(recetas);
// Funcionalidad de búsqueda
const buscador = document.getElementById('buscador');
const btnBuscar = document.getElementById('btn-buscar');
btnBuscar.addEventListener('click', function() {
const termino = buscador.value.toLowerCase();
const filtradas = recetas.filter(receta =>
receta.nombre.toLowerCase().includes(termino) ||
receta.ingredientes.some(ing => ing.toLowerCase().includes(termino))
);
cargarRecetas(filtradas);
});
function cargarRecetas(listaRecetas) {
const container = document.getElementById('recetas-container');
container.innerHTML = '';
listaRecetas.forEach(receta => {
const div = document.createElement('div');
div.className = 'receta';
div.innerHTML = `
<h3>${receta.nombre}</h3>
<p><strong>Ingredientes:</strong> ${receta.ingredientes.join(', ')}</p>
`;
container.appendChild(div);
});
}
});