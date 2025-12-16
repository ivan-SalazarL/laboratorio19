const contenedor = document.getElementById("contenedor");

for (let i = 1; i <= 10; i++) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${i}`)
    .then(res => res.json())
    .then(data => {
      contenedor.innerHTML += `
        <div style="border:1px solid #000; margin:10px; padding:10px;">
          <h4>${data.name}</h4>
          <img src="${data.sprites.front_default}">
          <p>ID: ${data.id}</p>
        </div>
      `;
    });
}
