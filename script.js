// Elemente aus dem HTML
const spielFormular = document.getElementById("spiel-formular");
const einsatzFeld = document.getElementById("einsatz");
const tippFeld = document.getElementById("tipp");
const guthabenAnzeige = document.getElementById("guthaben");
const ergebnis = document.getElementById("ergebnis");
const wuerfelnButton = document.getElementById("wuerfeln-button");
const neustartButton = document.getElementById("neustart-button");
const wuerfelAnzeigen = document.querySelectorAll(".wuerfel");

// Guthaben in Cent
let guthaben = 50000;

// Cent als Euro mit zwei Nachkommastellen anzeigen
function geldFormatieren(cent) {
  const betrag = (cent / 100).toFixed(2);
  return betrag.replace(".", ",") + " €";
}

function guthabenAktualisieren() {
  guthabenAnzeige.textContent = geldFormatieren(guthaben);
  einsatzFeld.max = guthaben / 100;
  wuerfelnButton.disabled = guthaben === 0;
}

// Eine Spielrunde
function rundeSpielen(event) {
  event.preventDefault();

  // Der Browser prüft min, max, step und required
  if (!spielFormular.reportValidity()) {
    return;
  }

  const einsatz = Math.round(Number(einsatzFeld.value) * 100);
  const tipp = Number(tippFeld.value);
  let treffer = 0;

