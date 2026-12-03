

const LIMITE_USUARIOS = 10;

const USUARIOS = [
  {
    matricula: "EWF38A",
    nombre: "Santiago Uribe",
    tipoVehiculo: "Moto",
    activo: true,
  },
  {
    matricula: "JFK404",
    nombre: "Cabezon Lopez",
    tipoVehiculo: "Carro Descapotable",
    activo: false,
  },
  {
    matricula: "SNP420",
    nombre: "Joint Mata",
    tipoVehiculo: "Avioneta",
    activo: true,
  },
  {
    matricula: "ULT000",
    nombre: "Ana García",
    tipoVehiculo: "Carro",
    activo: true,
  },
  {
    matricula: "FFF666",
    nombre: "Pandequesito Escobar",
    tipoVehiculo: "Moto Taxi",
    activo: true,
  },
];

function autorizarIngreso() {
  const nombre = prompt("Ingrese el nombre del propietario:");
  if (nombre === null || nombre.trim() === "") {
    alert("y la de meter el nombre te la sabes o que?");
    console.log("no metió el nombre wey");
    return;
  }

  const matricula = prompt("Ingrese la matrícula del vehículo:");
  if (matricula === null || matricula.trim() === "") {
    alert("Papi la matricula o aqui no entra nadie");
    console.log("no metió la matricula");
    return;
  }

  const nombreLimpio = nombre.trim().toLowerCase();
  const matriculaLimpia = matricula.trim().toUpperCase();

  const usuario = USUARIOS.find(
    (u) =>
      u.nombre.toLowerCase() === nombreLimpio &&
      u.matricula === matriculaLimpia
  );

  if (!usuario) {
    alert("Acceso denegado: F panita no hay acceso para ti");
    console.log("Nada, ese no lo tenemos pana pero dicho en la consola");
    return;
  }

  if (!usuario.activo) {
    alert("Acceso denegado: el usuario está muerto desde 1963");
    console.log(
      `Acceso denegado: ${usuario.nombre} con matrícula ${usuario.matricula} no se encuentra activo hace 63 años.`
    );
    return;
  }

  alert("Acceso permitido");
  console.log("Acceso permitido");
  console.log("Nombre:", usuario.nombre);
  console.log("Matrícula:", usuario.matricula);
  console.log("Tipo de vehículo:", usuario.tipoVehiculo);
  console.log("Estado:", usuario.activo ? "Activo" : "Inactivo");
}

function registrarUsuario() {

  if (USUARIOS.length >= LIMITE_USUARIOS) {
    alert(`No se puede registrar: ya se alcanzó el límite de ${LIMITE_USUARIOS} usuarios.`);
    console.log(`Registro rechazado: límite de ${LIMITE_USUARIOS} usuarios alcanzado.`);
    return;
  }


  const nombre = prompt("Ingrese el nombre del nuevo usuario:");
  if (nombre === null || nombre.trim() === "") {
    alert("Registro cancelado: debe ingresar un nombre.");
    console.log("Registro cancelado, el pana no metió el nombre.");
    return;
  }

  
  const matricula = prompt("Ingrese la matrícula del vehículo:");
  if (matricula === null || matricula.trim() === "") {
    alert("Registro cancelado: debe ingresar una matrícula.");
    console.log("Registro cancelado, el pana no metió la matrícula.");
    return;
  }
  const matriculaLimpia = matricula.trim().toUpperCase();

 
  const yaExiste = USUARIOS.some((u) => u.matricula === matriculaLimpia);
  if (yaExiste) {
    alert("Registro cancelado: esa matrícula ya está registrada.");
    console.log(`Registro cancelado: la matrícula ${matriculaLimpia} ya existe, fijo este tipo se robó el coche al dueño, llama a la policia`);
    return;
  }

  
  const tipoVehiculo = prompt("Ingrese el tipo de vehículo:");
  if (tipoVehiculo === null || tipoVehiculo.trim() === "") {
    alert("Registro cancelado: debe ingresar el tipo de vehículo.");
    console.log("Registro cancelado, el pana no metió el tipo de vehículo.");
    return;
  }

  const activo = confirm("¿El usuario está activo?\nAceptar = Activo, Cancelar = Inactivo");

  
  const nuevoUsuario = {
    matricula: matriculaLimpia,
    nombre: nombre.trim(),
    tipoVehiculo: tipoVehiculo.trim(),
    activo: activo,
  };
  USUARIOS.push(nuevoUsuario);

  alert("Usuario registrado correctamente.");
  console.log("Usuario registrado:", nuevoUsuario);
  console.log(`Usuarios registrados: ${USUARIOS.length}/${LIMITE_USUARIOS}`);
}

function mostrarMenu() {
  let opcion;

  do {
    opcion = prompt(
      "=== CONTROL DE ACCESO ===\n" +
        "1. Ingresar\n" +
        "2. Registrarse\n" +
        "3. Salir\n\n" +
        "Elija una opción (1, 2 o 3):"
    );

    
    if (opcion === null) {
      opcion = "3";
    }

    switch (opcion.trim()) {
      case "1":
        autorizarIngreso();
        break;
      case "2":
        registrarUsuario();
        break;
      case "3":
        alert("Hasta luego.");
        console.log("Programa finalizado.");
        break;
      default:
        alert("Opción no válida. Elija 1, 2 o 3.");
        console.log("Opción no válida debe ser uno de los numeros indicados con el digito, no con texto", opcion);
    }
  } while (opcion.trim() !== "3");
}

mostrarMenu();