let divTarjetas = document.getElementById("divTarjetas");

const GETVALUE = (id) => parseInt(document.getElementById(id).value);

function crearTarjetas() {
  const INICIO = GETVALUE('txtDesde');
  const FINAL = GETVALUE('txtHasta');
  const SALTO = GETVALUE('txtSalto');

  if (INICIO < 0) {
    return alert("El valor no puede ser menor a 0");
  }
  let contenido = "";
  for (let i = INICIO; i <= FINAL; i += SALTO) {
    contenido += `
      <div class="item">${i}</div>
    `
  }
  divTarjetas.innerHTML = contenido;
}

document.getElementById("btnGenerar").addEventListener('click', () => {
  crearTarjetas()
}
);