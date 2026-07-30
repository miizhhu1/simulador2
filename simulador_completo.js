
let clientes = [//creamos objetos
  { cedula: "1445457", nombre: "Mishell", apellido: "Yanez", ingresos: 1500, egresos: 500 },
  { cedula: "1458898", nombre: "Cris", apellido: "Lopez", ingresos: 2000, egresos: 850 },
  { cedula: "1349753", nombre: "Kevin", apellido: "Perez", ingresos: 500, egresos: 400 }
];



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
  document.getElementById("credito").classList.remove("activa");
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

//crear cliente
function guardarCliente() {

  // 1. Obtener datos del formulario, Convertir valores numéricos
  // Ya se convirtieron con recuperarFloat()
  let cedula = recuperaraTexto("txtCedula");
  let nombre = recuperaraTexto("txtNombre");
  let apellido = recuperaraTexto("txtApellido");
  let ingresos = recuperarFloat("txtIngresos");
  let egresos = recuperarFloat("txtEgresos");

    // Buscar cliente por cédula
  let clienteEncontrado = buscarCliente(cedula);


  // 3. Crear objeto cliente
  // Si NO existe → crear
  if (clienteEncontrado == null) {

    let cliente = {};

    cliente.cedula = cedula;
    cliente.nombre = nombre;
    cliente.apellido = apellido;
    cliente.ingresos = ingresos;
    cliente.egresos = egresos;

    clientes.push(cliente);

  } 
   // Si existe → actualizar
  else {

    clienteEncontrado.nombre = nombre;
    clienteEncontrado.apellido = apellido;
    clienteEncontrado.ingresos = ingresos;
    clienteEncontrado.egresos = egresos;

    // No se modifica:
    // clienteEncontrado.cedula

  }
 

  pintarClientes();

}

//registrar en la tabla clientes nuevos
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
    contenido += "<button onclick=\"seleccionarCliente('" + cliente.cedula + "')\">Actualizar</button>";
    contenido += "<button onclick=\"eliminarCliente('" + cliente.cedula + "')\">Eliminar</button>";

    contenido += "</td>";

    contenido += "</tr>";
  }

  cuerpoTabla.innerHTML = contenido;
}

// buscar cliente
function buscarCliente(cedula) {
  //guardamos el elemento encontrado
  let elementoCliente;
  //cliente encontraodo
  let clienteEncontrado = null;
  for (let i = 0; i < clientes.length; i++) {
    elementoCliente = clientes[i];
    if (elementoCliente.cedula == cedula) {
      clienteEncontrado = elementoCliente;
      break;
    }
  }
  return clienteEncontrado;
}

//actualizar cliente

function seleccionarCliente(cedula) {

  // 1. Buscar el cliente
  let cliente = buscarCliente(cedula);

  // 2. Guardarlo en clienteSeleccionado
  clienteSeleccionado = cliente;

  // Validar si existe
  if (cliente == null) {
    alert("Cliente no encontrado");
  } else {

    mostrarTextoEnCaja("txtCedula", clienteSeleccionado.cedula);
    mostrarTextoEnCaja("txtNombre", clienteSeleccionado.nombre);
    mostrarTextoEnCaja("txtApellido", clienteSeleccionado.apellido);
    mostrarTextoEnCaja("txtIngresos", clienteSeleccionado.ingresos);
    mostrarTextoEnCaja("txtEgresos", clienteSeleccionado.egresos);
  }

}

//limpiar cajas de texto
function limpiar() {

  mostrarTextoEnCaja("txtCedula", "");
  mostrarTextoEnCaja("txtNombre", "");
  mostrarTextoEnCaja("txtApellido", "");
  mostrarTextoEnCaja("txtIngresos", "");
  mostrarTextoEnCaja("txtEgresos", "");

  clienteSeleccionado = null;

}

//eliminnar
function eliminarCliente(cedula) {

    for (let i = 0; i < clientes.length; i++) {

        if (clientes[i].cedula == cedula) {

            clientes.splice(i, 1);
            break;

        }

    }

    pintarClientes();
    limpiar();

}

function buscarClienteCredito() {

  // 1. Tomar la cédula ingresada
  let cedula = recuperaraTexto("buscarCedulaCredito");

  // 2. Buscar el cliente
  let cliente = buscarCliente(cedula);

  // Contenedor donde se mostrarán los datos
  let datosClienteCredito = document.getElementById("datosClienteCredito");

  // 3. Si existe, mostrar sus datos
  if (cliente != null) {

    // Guardar el cliente encontrado
    clienteSeleccionado = cliente;

    datosClienteCredito.innerHTML =
      "<h3>Datos del Cliente</h3>" +
      "<p><strong>Cédula:</strong> " + cliente.cedula + "</p>" +
      "<p><strong>Nombre:</strong> " + cliente.nombre + "</p>" +
      "<p><strong>Apellido:</strong> " + cliente.apellido + "</p>" +
      "<p><strong>Ingresos:</strong> $" + cliente.ingresos + "</p>" +
      "<p><strong>Egresos:</strong> $" + cliente.egresos + "</p>";

} else {

    // Si no existe, dejar la variable vacía
    clienteSeleccionado = null;

    datosClienteCredito.innerHTML = "<p>Cliente no encontrado.</p>";

}

}

function calcularCredito() {
  

  // Verificar que exista un cliente seleccionado
  if (clienteSeleccionado == null) {
    alert("Primero debe buscar un cliente.");
    return;
  }

  // Recuperar datos
  let monto = recuperarFloat("montoCredito");
  let plazo = recuperarInt("plazoCredito");

  // Datos del cliente
  let ingresos = clienteSeleccionado.ingresos;
  let egresos = clienteSeleccionado.egresos;

  // Reutilizar funciones del simulador
  let disponible = calcularDisponible(ingresos, egresos);
  let capacidadPago = calcularCapacidadPago(disponible);
  let interes = calcularInteresSimple(monto, tasaInteres, plazo);
  let totalPagar = calcularTotalPagar(monto, interes);
  let cuotaMensual = calcularCuotaMensual(totalPagar, plazo);

  let aprobado = aprobarCredito(parseFloat(capacidadPago),parseFloat(cuotaMensual));

  // Mostrar resultados
  let resultado = document.getElementById("resultadoCredito");

  resultado.innerHTML =
    "<p>Capacidad de pago: $" + capacidadPago + "</p>" +
    "<p>Total a pagar: $" + totalPagar + "</p>" +
    "<p>Cuota mensual: $" + cuotaMensual + "</p>" +
    "<p><strong>Resultado: " +
    (aprobado ? "CRÉDITO APROBADO" : "CRÉDITO RECHAZADO") +
    "</strong></p>";
if (aprobado) {
    resultado.className = "aprobado";
} else {
    resultado.className = "rechazado";
}

  // Guardar valores para solicitar el crédito
  cuotaCalculada = cuotaMensual;
  montoCalculado = monto;
  plazoCalculado = plazo;
  creditoAprobado = aprobado;

  // Habilitar botón si fue aprobado
  document.getElementById("btnSolicitarCredito").disabled = !aprobado;
}
