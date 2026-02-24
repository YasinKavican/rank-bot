const express = require("express");
const fetch = require("node-fetch");

const app = express();

const API_KEY = "RGAPI-f4a71d19-4825-4e4f-bacc-133561af3578";
const PUUID = "Lec3z1nS5m6IZJYpITsX-zfSiDJ3_UcOfexXQdgp50p78oY2yKCTpwq0xse79Ry5PhQw4Vw6eRa6AQ";

app.get("/rank", async (req, res) => {
  try {
    const summonerRes = await fetch(
      `https://tr1.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${PUUID}?api_key=${API_KEY}`
    );
    const summonerData = await summonerRes.json();

    const leagueRes = await fetch(
      `https://tr1.api.riotgames.com/lol/league/v4/entries/by-summoner/${summonerData.id}?api_key=${API_KEY}`
    );
    const data = await leagueRes.json();

    const solo = data.find(q => q.queueType === "RANKED_SOLO_5x5");

    if (!solo) {
      return res.send("Unranked");
    }

    res.send(`🔥 ${solo.tier} ${solo.rank} (${solo.leaguePoints} LP)`);
  } catch (err) {
    console.log(err);
    res.send("Hata oluştu");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server çalışıyor"));
