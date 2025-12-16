let pokemones = [];
let indice = 0;
async function cargar() {
  for (let i = 1; i <= 12; i++) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
    pokemones.push(await res.json());
  }
  mostrar();
}
function mostrar() {
  cards.innerHTML = "";
  for (let i = indice; i < indice + 3 && i < pokemones.length; i++) {
    const p = pokemones[i];
    cards.innerHTML += `
      <div style="border:1px solid black; margin:10px;">
        <h4>${p.name}</h4>
        <img src="${p.sprites.front_default}">
        <p>ID: ${p.id}</p>
      </div>
    `;
  }
}
function siguiente() {
  if (indice + 3 < pokemones.length) {
    indice += 3;
    mostrar();
  }
}
function anterior() {
  if (indice - 3 >= 0) {
    indice -= 3;
    mostrar();
  }
}
cargar();
