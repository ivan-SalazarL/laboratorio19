function buscar() {
  const id = document.getElementById("pokemonId").value;

  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(res => res.json())
    .then(data => {
      const habilidades = data.abilities
        .map(h => h.ability.name)
        .join(", ");

      document.getElementById("resultado").innerHTML = `
        <h3>${data.name} (#${data.id})</h3>
        <img src="${data.sprites.front_default}">
        <p>Peso: ${data.weight}</p>
        <p>Altura: ${data.height}</p>
        <p>Habilidades: ${habilidades}</p>
      `;
    });
}
