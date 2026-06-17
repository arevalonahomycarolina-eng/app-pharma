let categoriasData = [];
let medicamentosData = [];
let lotesData = [];

document.addEventListener("DOMContentLoaded", () => {

    cargaDatos("categorias");
    cargaDatos("medicamentos");
    cargaDatos("lotes");

    // Abrir modales
    document.getElementById("btn-agregarMedicamentos")
        .addEventListener("click", () => {
            modalMedicamentos.showModal();
        });

    document.getElementById("btn-agregarCategorias")
        .addEventListener("click", () => {
            modalCategorias.showModal();
        });

    document.getElementById("btn-agregarLote")
        .addEventListener("click", () => {
            modalLotes.showModal();
        });

});

function cargaDatos(tabla) {

    const fd = new FormData();
    fd.append("datos", tabla);

    fetch("carga_datos.php", {
        method: "POST",
        body: fd
    })
    .then(response => response.json())
    .then(data => {

        if (tabla === "categorias") {
            viewCategorias(data);
        }
        else if (tabla === "medicamentos") {
            viewMedicamentos(data);
        }
        else if (tabla === "lotes") {
            viewLotes(data);
        }

    })
    .catch(error => console.error("Error:", error));
}

function viewCategorias(data) {

    const tbody = document.getElementById("tablaCategorias");

    tbody.innerHTML = "";

    data.forEach(cat => {

        tbody.innerHTML += `
            <tr>
                <td>${cat.categorias}</td>
            </tr>
        `;

    });

}

function viewMedicamentos(data) {

    const tbody = document.getElementById("tablaMedicamentos");

    tbody.innerHTML = "";

    data.forEach(med => 
tbody.innerHTML += `
<tr data-categoria="${med.id_categoria}">
    <td>${med.codigo_medicamento}</td>
    <td>${med.nombre_comercial}</td>
    <td>${med.forma_farmaceutica ?? ""}</td>
    <td>${med.concentracion ?? ""}</td>
    <td>${med.requiere_receta ? "Sí" : "No"}</td>
</tr>
`);
    }
function viewLotes(data){

    const tbody = document.getElementById("tablaLotes");

    tbody.innerHTML += `
<tr data-medicamento="${lote.codigo_medicamento}">
    <td>${lote.numero_lote}</td>
    <td>${lote.fecha_ingreso}</td>
    <td>${lote.fecha_caducidad}</td>
    <td>${lote.stock}</td>
    <td>${lote.ubicacion_almacen}</td>
    <td>$${lote.precio_compra}</td>
    <td>$${lote.precio_venta}</td>
    <td>Datos</td>
</tr>
`;

}

const modalMedicamentos = document.getElementById("modalMedicamentos");
const modalCategorias = document.getElementById("modalCategorias");
const modalLotes = document.getElementById("modalLotes");

document.getElementById("cerrarMedicamentos")
.addEventListener("click", () => {
    modalMedicamentos.close();
});

document.getElementById("cerrarCategoria")
.addEventListener("click", () => {
    modalCategorias.close();
});

document.getElementById("cerrarLotes")
.addEventListener("click", () => {
    modalLotes.close();
});

const tablaMedicamentos = document.getElementById("tablaMedicamentos");
const tablaCategorias = document.getElementById("tablaCategorias");
const tablaLotes = document.getElementById("tablaLotes");

document.getElementById("formMedicamentos")
.addEventListener("submit", function(e) {


    e.preventDefault();

    const datos = new FormData(this);

    tablaMedicamentos.innerHTML += `
        <tr>
            <td>${datos.get("codigo")}</td>
            <td>${datos.get("nombre")}</td>
            <td>${datos.get("forma")}</td>
            <td>${datos.get("conc")}</td>
        <td>
        <span class="${
            datos.get("receta").toUpperCase() === "REQUERIDA"
            ? "badge-receta"
            : "badge-libre"
        }">
            ${datos.get("receta")}
        </span>
        </td>
        </tr>
    `;

    this.reset();
    modalMedicamentos.close();

});

document.getElementById("formCategorias")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const categoria = document.getElementById("categoria").value;

    tablaCategorias.innerHTML += `
        <tr>
            <td>${categoria}</td>
        </tr>
    `;

    this.reset();
    modalCategorias.close();

});

document.getElementById("formLotes")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const datos = new FormData(this);

    tablaLotes.innerHTML += `
        <tr>
            <td>${datos.get("n_lote")}</td>
            <td>${datos.get("ingreso")}</td>
            <td>${datos.get("caducidad")}</td>
            <td>${datos.get("stock")}</td>
            <td>${datos.get("ubicacion")}</td>
            <td>${datos.get("compra")}</td>
            <td>${datos.get("venta")}</td>
            <td>${datos.get("estado")}</td>
        </tr>
    `;

    this.reset();
    modalLotes.close();

});

let filaMedicamento = null;
let filaCategoria = null;
let filaLote = null;

// Medicamentos
tablaMedicamentos.addEventListener("click", (e) => {

    const fila = e.target.closest("tr");

    if (!fila) return;

    tablaMedicamentos.querySelectorAll("tr").forEach(tr => {
        tr.classList.remove("seleccionada");
    });

    fila.classList.add("seleccionada");
    filaMedicamento = fila;

});

// Categorías
tablaCategorias.addEventListener("click", (e) => {

    const fila = e.target.closest("tr");

    if (!fila) return;

    tablaCategorias.querySelectorAll("tr").forEach(tr => {
        tr.classList.remove("seleccionada");
    });

    fila.classList.add("seleccionada");
    filaCategoria = fila;

});

// Lotes
tablaLotes.addEventListener("click", (e) => {

    const fila = e.target.closest("tr");

    if (!fila) return;

    tablaLotes.querySelectorAll("tr").forEach(tr => {
        tr.classList.remove("seleccionada");
    });

    fila.classList.add("seleccionada");
    filaLote = fila;

});

document.getElementById("btn-editaMedicamentos")
.addEventListener("click", () => {

    if (!filaMedicamento) {
        alert("Seleccione un medicamento");
        return;
    }

    const celdas = filaMedicamento.querySelectorAll("td");

    celdas[0].textContent = prompt("Código:", celdas[0].textContent);
    celdas[1].textContent = prompt("Nombre:", celdas[1].textContent);
    celdas[2].textContent = prompt("Forma:", celdas[2].textContent);
    celdas[3].textContent = prompt("Concentración:", celdas[3].textContent);
    celdas[4].textContent = prompt("Receta:", celdas[4].textContent);

});

document.getElementById("btn-editaCategorias")
.addEventListener("click", () => {

    if (!filaCategoria) {
        alert("Seleccione una categoría");
        return;
    }

    const celda = filaCategoria.querySelector("td");

    celda.textContent = prompt(
        "Nombre de la categoría:",
        celda.textContent
    );

});

document.getElementById("btn-editaLote")
.addEventListener("click", () => {

    if (!filaLote) {
        alert("Seleccione un lote");
        return;
    }

    const celdas = filaLote.querySelectorAll("td");

    for (let i = 0; i < celdas.length; i++) {

        const nuevoValor = prompt(
            "Editar valor:",
            celdas[i].textContent
        );

        if (nuevoValor !== null) {
            celdas[i].textContent = nuevoValor;
        }

    }

});

document.getElementById("btn-eliminarMedicamentos")
.addEventListener("click", () => {

    if (!filaMedicamento) {
        alert("Seleccione un medicamento");
        return;
    }

    if (confirm("¿Desea eliminar este medicamento?")) {

        filaMedicamento.remove();
        filaMedicamento = null;

    }

});

document.getElementById("btn-eliminarCategorias")
.addEventListener("click", () => {

    if (!filaCategoria) {
        alert("Seleccione una categoría");
        return;
    }

    if (confirm("¿Desea eliminar esta categoría?")) {

        filaCategoria.remove();
        filaCategoria = null;

    }

});

document.getElementById("btn-eliminarLote")
.addEventListener("click", () => {

    if (!filaLote) {
        alert("Seleccione un lote");
        return;
    }

    if (confirm("¿Desea eliminar este lote?")) {

        filaLote.remove();
        filaLote = null;

    }

});