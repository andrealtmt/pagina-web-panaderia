// Variables
const carrito = document.querySelector('#carrito');
const contenedorCarrito = document.querySelector('#lista-carrito tbody');
const listaCursos = document.querySelector('#lista-cursos');
const btnVaciarCarrito = document.querySelector('#vaciar-carrito');
const btnAgregarCarrito = document.querySelectorAll('.agregar-carrito');
const notificacionCarrito = document.querySelector('#notificacion-carrito');
let articulosCarrito = [];

// Event listeners
cargarEventListeners();
function cargarEventListeners() {
    // Escucha cuando se agrega un curso
    listaCursos.addEventListener('click', agregarCurso);

    // Vaciar el carrito
    btnVaciarCarrito.addEventListener('click', () => {
        articulosCarrito = [];
        actualizarNotificacionCarrito();
        limpiarHTML();
    });

    // Eliminar curso del carrito
    carrito.addEventListener('click', eliminarCurso);
}

// Funciones
function agregarCurso(e) {
    e.preventDefault();

    if (e.target.classList.contains('agregar-carrito')) {
        const cursoSeleccionado = e.target.parentElement.parentElement;
        leerDatosCurso(cursoSeleccionado);
        mostrarToast('¡Curso agregado al carrito!');
    }
}

function leerDatosCurso(curso) {
    // Crear objeto con el contenido del curso seleccionado
    const infoCurso = {
        imagen: curso.querySelector('img').src,
        titulo: curso.querySelector('h4').textContent,
        precio: parseFloat(curso.querySelector('.precio span').textContent.replace('$', '')),
        id: curso.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    };

    // Revisar si el curso ya existe en el carrito
    const existe = articulosCarrito.some(curso => curso.id === infoCurso.id);
    if (existe) {
        // Actualizar cantidad
        articulosCarrito = articulosCarrito.map(curso => {
            if (curso.id === infoCurso.id) {
                curso.cantidad++;
            }
            return curso;
        });
    } else {
        // Agregar curso al carrito
        articulosCarrito = [...articulosCarrito, infoCurso];
    }

    actualizarNotificacionCarrito();
    carritoHTML();
}

function eliminarCurso(e) {
    if (e.target.classList.contains('borrar-curso')) {
        const cursoId = e.target.getAttribute('data-id');

        // Buscar el curso en el carrito
        articulosCarrito = articulosCarrito.map(curso => {
            if (curso.id === cursoId) {
                curso.cantidad--; // Reducir la cantidad en 1
                if (curso.cantidad === 0) {
                    return null; // Si llega a 0, se marcará para eliminar
                }
            }
            return curso;
        }).filter(curso => curso !== null); // Eliminar los cursos con cantidad 0

        actualizarNotificacionCarrito();
        carritoHTML();
    }
}


function carritoHTML() {
    // Limpiar el HTML
    limpiarHTML();

    // Recorrer el carrito y generar el HTML
    articulosCarrito.forEach(curso => {
        const { imagen, titulo, precio, cantidad, id } = curso;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${imagen}" width="150"></td>
            <td>${titulo}</td>
            <td>$${(precio * cantidad).toFixed(2)}</td>
            <td>${cantidad}</td>
            <td><a href="#" class="borrar-curso" data-id="${id}">X</a></td>
        `;
        contenedorCarrito.appendChild(row);
    });
}

// Limpiar el HTML del carrito
function limpiarHTML() {
    while (contenedorCarrito.firstChild) {
        contenedorCarrito.removeChild(contenedorCarrito.firstChild);
    }
}

// Actualizar la burbuja del carrito
function actualizarNotificacionCarrito() {
    const cantidadTotal = articulosCarrito.reduce((total, curso) => total + curso.cantidad, 0);
    notificacionCarrito.dataset.cantidadnotificacion = cantidadTotal;

    if (cantidadTotal > 0) {
        notificacionCarrito.classList.add('notificacion-carrito--visible');
    } else {
        notificacionCarrito.classList.remove('notificacion-carrito--visible');
    }
}

// Mostrar notificación tipo "toast"
function mostrarToast(mensaje) {
    const toast = document.createElement('div');
    toast.textContent = mensaje;
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.backgroundColor = '#379e18';
    toast.style.color = '#fff';
    toast.style.padding = '10px 20px';
    toast.style.borderRadius = '5px';
    toast.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.3)';
    toast.style.zIndex = '1000';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s ease-in-out';

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.addEventListener('transitionend', () => {
            toast.remove();
        });
    }, 3000);
}
