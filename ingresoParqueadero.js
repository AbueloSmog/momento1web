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

autorizarIngreso();