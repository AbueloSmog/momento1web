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
    activo: false,
  },
];


function autorizarIngreso() {
  // 1. Primero se pide el nombre
  const nombre = prompt("Ingrese el nombre del propietario:");
  if (nombre === null || nombre.trim() === "") {
    alert("Debe ingresar un nombre.");
    console.log("Ingreso cancelado: no se ingresó nombre.");
    return;
  }

  // 2. Luego se pide la matrícula
  const matricula = prompt("Ingrese la matrícula del vehículo:");
  if (matricula === null || matricula.trim() === "") {
    alert("Debe ingresar una matrícula.");
    console.log("Ingreso cancelado: no se ingresó matrícula.");
    return;
  }

  // 3. Se busca al usuario por nombre y matrícula (ignorando mayúsculas y espacios)
  const nombreLimpio = nombre.trim().toLowerCase();
  const matriculaLimpia = matricula.trim().toUpperCase();

  const usuario = USUARIOS.find(
    (u) =>
      u.nombre.toLowerCase() === nombreLimpio &&
      u.matricula === matriculaLimpia
  );

  // 4. Si no existe la combinación nombre + matrícula
  if (!usuario) {
    alert("Acceso denegado: el usuario no existe o los datos no coinciden.");
    console.log("Acceso denegado: el usuario no existe o los datos no coinciden.");
    return;
  }

  // 5. Si existe pero no está activo
  if (!usuario.activo) {
    alert("Acceso denegado: el usuario no se encuentra activo.");
    console.log(
      `Acceso denegado: ${usuario.nombre} con matrícula ${usuario.matricula} no se encuentra activo.`
    );
    return;
  }

  // 6. Todo correcto
  alert("Acceso permitido");
  console.log("Acceso permitido");
  console.log("Nombre:", usuario.nombre);
  console.log("Matrícula:", usuario.matricula);
  console.log("Tipo de vehículo:", usuario.tipoVehiculo);
  console.log("Estado:", usuario.activo ? "Activo" : "Inactivo");
}

autorizarIngreso();