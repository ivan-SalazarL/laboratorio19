fetch("https://pokeapi.co/api/v2/pokemon/charizard")
  .then(res => res.json())
  .then(data => {
    data.stats.forEach(stat => {
      console.log(stat.stat.name, ":", stat.base_stat);
    });
  });
