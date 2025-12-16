function verStats() {
  const p = document.getElementById("poke").value;

  fetch(`https://pokeapi.co/api/v2/pokemon/${p}`)
    .then(res => res.json())
    .then(data => {
      stats.innerHTML = "";
      data.stats.forEach(s => {
        stats.innerHTML += `<li>${s.stat.name}: ${s.base_stat}</li>`;
      });
    });
}
