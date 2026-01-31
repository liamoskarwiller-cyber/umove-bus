const express = require("express");
const fetch = require("node-fetch");


const app = express();
const PORT = 3000;


app.get("/bus/:id", async (req, res) => {
    const bus = req.params.id;
    try {
        const response = await fetch(
            `https://wsilb.moviatrafik.dk/infotainment/v3/vehicle/${bus}/1`
        );
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Fejl ved hentning af data" });
    }
});


app.use(express.static("public"));


app.listen(PORT, () => {
    console.log(`Server kører på http://localhost:${PORT}`);
});
