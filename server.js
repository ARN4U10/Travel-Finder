const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// SERVIR FRONTEND
app.use(express.static("public"));

// Array en memòria per guardar favorits
let favorites = [];

// GET FAVORITES
app.get("/favorites", (req, res) => {
    res.json(favorites);
});

// POST FAVORITE
app.post("/favorites", (req, res) => {
    const { country, capital, region, population, flag } = req.body;

    const exists = favorites.find(
        f => f.country.toLowerCase() === country.toLowerCase()
    );

    if (exists) {
        return res.status(400).json({
            message: "Aquest país ja està guardat com a favorit"
        });
    }

    const newFavorite = {
        id: Date.now(),
        country,
        capital,
        region,
        population,
        flag
    };

    favorites.push(newFavorite);

    res.status(201).json(newFavorite);
});

// DELETE FAVORITE
app.delete("/favorites/:id", (req, res) => {
    const id = parseInt(req.params.id);
    favorites = favorites.filter(f => f.id !== id);
    res.json({ message: "Destinació eliminada" });
});

app.listen(PORT, () => {
    console.log(`Servidor executant-se al port ${PORT}`);
});