let divTarjetas = document.getElementById("divTarjetas");

const GETVALUE = (id) => parseInt(document.getElementById(id).value);

function crearTarjetas() {
  const INICIO = GETVALUE('txtDesde');
  const FINAL = GETVALUE('txtHasta');
  const SALTO = GETVALUE('txtSalto');

  let contenido = "";
  for (let i = 1; i <= 5; i++) {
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