const entryText = document.getElementById('entryText');
const analyzeBtn = document.getElementById('analyzeBtn');
const auraResult = document.getElementById('auraResult');
const mainContainer = document.getElementById('mainContainer');

analyzeBtn.addEventListener('click', () => {
    const text = entryText.value.trim().toLowerCase();
    if (!text) return alert("Scrivi qualcosa prima!");

    auraResult.innerText = "L'AI locale sta leggendo la tua anima...";
    if (mainContainer) mainContainer.classList.remove('shake-active');

    // Simulazione immediata dell'analisi del testo senza chiamate di rete esterne
    setTimeout(() => {
        let detectedMood = "neutro";

        if (text.includes("felic") || text.includes("content") || text.includes("gioi") || text.includes("bella")) {
            detectedMood = "felicità";
        } else if (text.includes("trist") || text.includes("piang") || text.includes("malinconia")) {
            detectedMood = "tristezza";
        } else if (text.includes("rabbia") || text.includes("incazz") || text.includes("odio") || text.includes("furia")) {
            detectedMood = "rabbia";
        } else if (text.includes("ansia") || text.includes("preoccupat") || text.includes("paura") || text.includes("stress")) {
            detectedMood = "ansia";
        } else if (text.includes("calm") || text.includes("pace") || text.includes("tranquill") || text.includes("relax")) {
            detectedMood = "calma";
        }

        updateAura(detectedMood);
    }, 800); // Ritardo di quasi un secondo per simulare l'attesa dell'AI
});

function updateAura(mood) {
    const root = document.documentElement;
    if (mood === "felicità") {
        auraResult.innerText = "La tua Aura splende di Giallo: Felicità ed Energia!";
        root.style.setProperty('--aura-color-1', '#ffe259');
        root.style.setProperty('--aura-color-2', '#ffa751');
    } else if (mood === "tristezza") {
        auraResult.innerText = "La tua Aura è di un Blu profondo: Tristezza o Riflessione.";
        root.style.setProperty('--aura-color-1', '#3a7bd5');
        root.style.setProperty('--aura-color-2', '#3a6073');
    } else if (mood === "rabbia") {
        auraResult.innerText = "La tua Aura è un Fuoco Rosso: Rabbia o Forte Passione!";
        root.style.setProperty('--aura-color-1', '#f857a6');
        root.style.setProperty('--aura-color-2', '#ff5858');
        if (mainContainer) mainContainer.classList.add('shake-active');
    } else if (mood === "ansia") {
        auraResult.innerText = "La tua Aura è Viola elettrico: Ansia o Forte Stress.";
        root.style.setProperty('--aura-color-1', '#a8c0ff');
        root.style.setProperty('--aura-color-2', '#3f2b96');
        if (mainContainer) mainContainer.classList.add('shake-active');
    } else if (mood === "calma") {
        auraResult.innerText = "La tua Aura è Verde smeraldo: Calma, Pace ed Equilibrio.";
        root.style.setProperty('--aura-color-1', '#11998e');
        root.style.setProperty('--aura-color-2', '#38ef7d');
    } else {
        auraResult.innerText = "La tua Aura è Grigio Neutro. Prova a usare parole più forti!";
        root.style.setProperty('--aura-color-1', '#e0e0e0');
        root.style.setProperty('--aura-color-2', '#f5f5f5');
    }
}
