// Berechnet, wie weit die Schallplatte nach rechts rollen darf,
// damit sie genau am rechten Bildschirmrand stehen bleibt.
function setRollweg() {
    let vinyl = document.querySelector(".vinyl");
    if (!vinyl) return;

    // Position ohne die aktuelle Verschiebung messen (Rahmen + Abstand im Rahmen)
    let rahmen = vinyl.parentElement.getBoundingClientRect();
    let rechtsVonPlatte = rahmen.left + vinyl.offsetLeft + vinyl.offsetWidth;
    let abstandZumRand = document.documentElement.clientWidth - rechtsVonPlatte - 16;

    vinyl.style.setProperty("--rollweg", Math.max(0, abstandZumRand) + "px");
}

window.addEventListener("load", setRollweg);
window.addEventListener("resize", setRollweg);
