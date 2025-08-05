fetchData();

async function fetchData(params) {
  try {
    const pokemonName = document
      .getElementById("pokemonName")
      .value.toLowerCase();
    const response = await fetch(
      ` https://pokeapi.co/api/v2/pokemon/${pokemonName}`
    );

    if (!response.ok) {
      throw new Error("could not fetch resource");
    }

    const data = await response.json();
    const pokemonSprite = data.sprites.back_shiny;
    const frontshiny = data.sprites.front_shiny;
    const backshiny = data.sprites.front_default;

    const imgElement = document.getElementById("pokemonSprite");
    const imgElement2 = document.getElementById("frontshiny");
    const imgElement3 = document.getElementById("backshiny");

    imgElement.src = pokemonSprite;
    imgElement.style.display = "block";

    imgElement2.src = frontshiny;
    imgElement2.style.display = "block";

    imgElement3.src = backshiny;
    imgElement3.style.display = "block";

    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
