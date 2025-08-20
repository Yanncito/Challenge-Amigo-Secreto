//El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

// 👉 Agregar nombres a la lista
function agregarAmigo() {
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("⚠️ Por favor, ingresa un nombre válido.");
    return;
    }
    amigos.push(nombre);
    input.value = ""; // limpiar el campo
    mostrarLista();
  }

// 👉 Mostrar lista de amigos en <ul id="listaAmigos">
function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpiar la lista antes de agregar

    for (let i = 0; i < amigos.length; i++) {
      let li = document.createElement("li");
      li.textContent = amigos[i];
      lista.appendChild(li);
    }
}

// 👉 Sortear un amigo aleatorio
function sortearAmigo() {
  let resultado = document.getElementById("resultado");
  resultado.innerHTML = ""; // limpiar resultados anteriores

  if (amigos.length === 0) {
    alert("⚠️ No hay amigos en la lista para sortear.");
    return;
  }

  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  let amigoSorteado = amigos[indiceAleatorio];

  let li = document.createElement("li");
  li.textContent = `🎉 El amigo secreto es: ${amigoSorteado}`;
  resultado.appendChild(li);

  amigos = []; // vaciar array
  document.getElementById("listaAmigos").innerHTML = ""; // limpiar lista
  document.getElementById("amigo").value = ""; // limpiar input
}