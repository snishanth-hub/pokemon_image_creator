async function fetchdata() {
    try {
        const pokemonname = document.getElementById("pokename").value;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonname}`);

        if (!response.ok) {
            throw new Error("Could not find resource");
        }

        const data = await response.json();
        const img = data.sprites.front_default;
        const imgelement = document.getElementById("pokemonsprite");
        imgelement.src = img;
        imgelement.style.display="block";
    } catch (error) {
        console.error("Error:", error.message);
    }
}
