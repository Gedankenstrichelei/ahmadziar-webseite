/* =======================================================================
   ZUSATZ für ahmadziar.de
   -----------------------------------------------------------------------
   Diese Datei ergänzt musik-daten.js, ohne sie zu verändern.
   Hier stehen Dinge, die nicht in den Musikdaten stehen:
   Erscheinungsdatum, Links zu den Streaming-Plattformen und die Zeilen,
   die auf der Seite groß gezeigt werden.

   WICHTIG BEIM BEARBEITEN
   - Links immer zwischen die Anführungszeichen setzen: "https://..."
   - Die Kommas am Zeilenende stehen lassen.
   - Ein leerer Link ("") ist kein Fehler: Dann öffnet der Knopf die Suche
     nach dem Album auf der jeweiligen Plattform.
   ======================================================================= */

window.ZUSATZ = {

  /* So heißt du auf den Streaming-Plattformen.
     Damit sucht die Seite deine Lieder auf Spotify, Apple Music usw. */
  kuenstler: "Ahmad Ziar Samimi",

  /* Pro Album: Erscheinungsdatum und direkte Links zum Album.
     Beispiel, wie ein ausgefüllter Link aussieht:
       spotify: "https://open.spotify.com/album/1AbCdEfGhIjKlMnOpQrStU",  */
  alben: {

    "ER": {
      erschienen:   "23.09.2025",
      spotify:      "https://open.spotify.com/album/79RS7Qtl8f9Qq04OiYUP7e",
      appleMusic:   "https://music.apple.com/de/album/er/1841728996",
      amazonMusic:  "",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_mILbSwPJb6NMGFZcCaBVcBUIiVtd1B6cs",
      deezer:       "https://www.deezer.com/album/825785311"
    },

    "WIR": {
      erschienen:   "11.04.2025",
      spotify:      "https://open.spotify.com/album/6zSBFM2XQuATq4YHPhW9mi",
      appleMusic:   "https://music.apple.com/de/album/wir/1806933622",
      amazonMusic:  "",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_lpOpNe74wxt5m8ufR3scVHD59AlGJzJWI",
      deezer:       "https://www.deezer.com/album/738579721"
    },

    "DU": {
      erschienen:   "27.01.2025",
      spotify:      "",
      appleMusic:   "https://music.apple.com/de/album/du/1793149199",
      amazonMusic:  "https://music.amazon.de/albums/B0DV5LJ7PD",
      youtubeMusic: "https://music.youtube.com/playlist?list=OLAK5uy_myKhWRksMQHlLratRmf3_EBAeqCyXortE",
      deezer:       "https://www.deezer.com/album/703825201"
    }
  },

  /* Große Zeilen auf der Seite (je Album ein Plakat). Der Text wird aus
     den Lyrics in musik-daten.js übernommen:
     album = Albumtitel, lied = Liednummer, ab = erste Zeile (genau wie im
     Songtext), zeilen = wie viele Zeilen ab dort gezeigt werden. */
  zitate: [
    { album: "ER",  lied: 11, ab: "Ich bin erschaffen als Licht in der Nacht", zeilen: 2 },
    { album: "WIR", lied: 1,  ab: "Was ich nicht spende vergeht.", zeilen: 2 },
    { album: "DU",  lied: 1,  ab: "Wer bin ich?", zeilen: 3 }
  ],

  /* Zeilen für die Laufbänder (gleicher Aufbau wie oben). */
  laufband: [
    { album: "WIR", lied: 1,  ab: "Nur was ich teile besteht.", zeilen: 1 },
    { album: "WIR", lied: 11, ab: "Wach auf!", zeilen: 2 },
    { album: "DU",  lied: 5,  ab: "Du bist mir nah", zeilen: 1 },
    { album: "ER",  lied: 9,  ab: "Schulter an Schulter", zeilen: 1 },
    { album: "WIR", lied: 5,  ab: "DU bist die Kraft!", zeilen: 1 },
    { album: "DU",  lied: 4,  ab: "Alles vergeht nur DU bleibst bis zuletzt!", zeilen: 1 },
    { album: "WIR", lied: 8,  ab: "Oh mein Herr lass mich eine Brücke sein", zeilen: 1 }
  ]
};
