
let clientes = [];
let creditos = [];

let tasaInteres = 15;
let clienteSeleccionado = null;
let cuotaCalculada = 0;
let montoCalculado = 0;
let plazoCalculado = 0;
let creditoAprobado = false;


//Para recuperar o mostrar información usar los métodos de la clase utilitarios, puede agregar métodos adicionales en utilitarios
function ocultarSecciones() {
  document.getElementById("parametros").classList.remove("activa");
  document.getElementById("clientes").classList.remove("activa");
}

function mostrarSeccion(id) {

  ocultarSecciones();

  document.getElementById(id).classList.add("activa");

}

function guardarTasa() {

  // 1. Obtener el valor y convertir a número
  let tasa = recuperarFloat("tasaInteres");

  // 2. Validar
  if (tasa >= 10 && tasa <= 20) {
    document.getElementById("mensajeTasa").textContent =
      "Tasa configurada correctamente: " + tasa + "%";
  } else {
    document.getElementById("mensajeTasa").textContent =
      "La tasa debe estar entre 10% y 20%";
  }
}

function guardarCliente() {

  // 1. Obtener datos del formulario, Convertir valores numéricos
  // Ya se convirtieron con recuperarFloat()
  let cedula = recuperaraTexto("txtCedula");
  let nombre = recuperaraTexto("txtNombre");
  let apellido = recuperaraTexto("txtApellido");
  let ingresos = recuperarFloat("txtIngresos");
  let egresos = recuperarFloat("txtEgresos");


  // 3. Crear objeto cliente
  let cliente = {};

  cliente.cedula = cedula;
  cliente.nombre = nombre;
  cliente.apellido = apellido;
  cliente.ingresos = ingresos;
  cliente.egresos = egresos;

  // 4. Agregarlo al arreglo
  clientes.push(cliente);

  pintarClientes();

}

function pintarClientes() {

  let cuerpoTabla = document.getElementById("tablaClientes");

  let contenido = "";

  for (let i = 0; i < clientes.length; i++) {

    let cliente = clientes[i];

    contenido += "<tr>";

    contenido += "<td>" + cliente.cedula + "</td>";
    contenido += "<td>" + cliente.nombre + "</td>";
    contenido += "<td>" + cliente.apellido + "</td>";
    contenido += "<td>" + cliente.ingresos + "</td>";
    contenido += "<td>" + cliente.egresos + "</td>";

    contenido += "<td>";
    contenido += "<button onclick='actualizarCliente(" + i + ")'>Actualizar</button>";
    contenido += "</td>";

    contenido += "</tr>";
  }

  cuerpoTabla.innerHTML = contenido;
}