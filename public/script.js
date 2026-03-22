function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function searchCountry() {

    const country = document.getElementById("countryInput").value;
    const loading = document.getElementById("loading");
    const resultDiv = document.getElementById("result");
    const errorDiv = document.getElementById("error");

    loading.style.display = "block";
    resultDiv.innerHTML = "";
    errorDiv.textContent = "";

    try {
        await delay(3000);
        const response = await fetch(`https://restcountries.com/v3.1/name/${country}`);

        if (!response.ok) {
            throw new Error("País no trobat");
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            throw new Error("País no trobat");
        }

        const countryData = data[0];

        const name = countryData.name.common;
        const capital = countryData.capital ? countryData.capital[0] : "No disponible";
        const region = countryData.region;
        const population = countryData.population;
        const flag = countryData.flags.png;

        resultDiv.innerHTML = `
            <h3>${name}</h3>
            <p>Capital: ${capital}</p>
            <p>Regió: ${region}</p>
            <p>Població: ${population}</p>
            <img src="${flag}" width="100">
            <br><br>
            <button onclick="addFavorite('${name}', '${capital}', '${region}', '${population}', '${flag}')">
            Afegir a favorits
            </button>
        `;
    } catch (error) {
        errorDiv.textContent = "Error: el país no existeix o no s'ha pogut carregar.";
    } finally {
        loading.style.display = "none";
    }
}

async function addFavorite(country, capital, region, population, flag) {

    await fetch("/favorites", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            country: country,
            capital: capital,
            region: region,
            population: population,
            flag: flag
        })
    });

    loadFavorites();
}

async function loadFavorites() {

    const response = await fetch("/favorites");
    const data = await response.json();

    const list = document.getElementById("favorites");
    list.innerHTML = "";

    data.forEach(f => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${f.country}</strong><br>
            Capital: ${f.capital}<br>
            Regió: ${f.region}<br>
            Població: ${f.population}<br>
            <img src="${f.flag}" width="50"><br>
            <button onclick="deleteFavorite(${f.id})">Eliminar</button>
        `;

        list.appendChild(li);
    });
}

async function deleteFavorite(id) {

    await fetch(`/favorites/${id}`, {
        method: "DELETE"
    });

    loadFavorites();
}

loadFavorites();