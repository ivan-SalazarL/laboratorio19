function buscar() {
  const valor = document.getElementById("poke").value;

  fetch(`https://pokeapi.co/api/v2/pokemon/${valor}`)
    .then(res => res.json())
    .then(data => {
      const tipos = data.types
        .map(t => t.type.name)
        .join(", ");

      info.innerHTML = `
        <h3>${data.name}</h3>
        <img src="${data.sprites.front_default}">
        <p>Tipos: ${tipos}</p>
      `;
    });
}
