import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';
import Game from './game.js';
import Swal from 'sweetalert2';

const regexInput = document.getElementById("regex");
const textoInput = document.getElementById("texto");
const resultadoDiv = document.getElementById("resultado");

function validarTexto() {
  const regexStr = regexInput.value;
  const texto = textoInput.value;

  try {
    const regex = new RegExp(regexStr, "g");
    const coincidencias = [...texto.matchAll(regex)];

    if (coincidencias.length > 0) {
      let textoResaltado = texto.replace(regex, match => `<mark>${match}</mark>`);

      let lista = coincidencias.map(match => {
        const inicio = match.index;
        const fin = inicio + match[0].length;
        return `<li>${match[0]} (índice ${inicio}–${fin})</li>`;
      }).join("");

      resultadoDiv.innerHTML = `
        <p class="total"><strong>Total de coincidencias:</strong> ${coincidencias.length}</p>
        <p><strong>Texto resaltado:</strong></p>
        <div class="texto-resaltado">${textoResaltado}</div>
        <div class="scroll-area">
          <ul>${lista}</ul>
        </div>
      `;
    } else {
      resultadoDiv.innerHTML = "<p>No hay coincidencias</p>";
    }
  } catch (error) {
    resultadoDiv.innerHTML = "<p style='color:red;'>Expresión regular inválida</p>";
  }
}


regexInput.addEventListener("input", validarTexto);
textoInput.addEventListener("input", validarTexto);
