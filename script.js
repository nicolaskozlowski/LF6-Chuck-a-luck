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

  // Dreimal würfeln und Treffer zählen
  for (let i = 0; i < 3; i++) {
    const augenzahl = Math.floor(Math.random() * 6) + 1;
    wuerfelAnzeigen[i].textContent = augenzahl;

    if (augenzahl === tipp) {
      treffer = treffer + 1;
    }
  }

  // Auszahlung berechnen und Guthaben ändern
  let auszahlung = 0;
  if (treffer > 0) {
    auszahlung = einsatz * (1 + treffer);
  }

  const gewinn = auszahlung - einsatz;
  guthaben = guthaben - einsatz + auszahlung;
  ergebnis.textContent = treffer + " Treffer. Auszahlung: " + geldFormatieren(auszahlung)
    + ". Gewinn / Verlust: " + geldFormatieren(gewinn) + ".";
  guthabenAktualisieren();

  if (guthaben === 0) {
    ergebnis.textContent += " Guthaben aufgebraucht. Bitte starte neu.";
  }
}

// Neu laden setzt das gesamte Spiel zurück
function neuesSpielStarten() {
  window.location.reload();
}

// Schaltflächen verbinden
spielFormular.addEventListener("submit", rundeSpielen);
neustartButton.addEventListener("click", neuesSpielStarten);
guthabenAktualisieren();
