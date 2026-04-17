const quotes = [
    {text: "Deviens ce que tu es.", author: "Nietzsche"},
    {text: "Connais-toi toi-même.", author: "Socrate"},
    {text: "Le bonheur dépend de nous.", author: "Aristote"},
    {text: "Ce qui ne me tue pas me rend plus fort.", author: "Nietzsche"},
    {text: "Rien n’est permanent sauf le changement.", author: "Héraclite"},
    {text: "Le doute est le commencement de la sagesse.", author: "Descartes"},
    {text: "La simplicité est la sophistication suprême.", author: "Léonard de Vinci"},
];

// 🔥 Fonction pour obtenir la date en Italie
function getItalyDate() {
    const now = new Date();

    const formatter = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Rome',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric'
    });

    const parts = formatter.formatToParts(now);

    let day, month, year;
    parts.forEach(p => {
        if (p.type === 'day') day = parseInt(p.value);
        if (p.type === 'month') month = parseInt(p.value);
        if (p.type === 'year') year = parseInt(p.value);
    });

    return { day, month, year };
}

// 🎯 Générer un index stable basé sur la date italienne
function getQuoteIndex() {
    const { day, month, year } = getItalyDate();

    // formule simple mais stable
    const seed = year * 10000 + month * 100 + day;

    return seed % quotes.length;
}

// 📢 Affichage
function displayQuote() {
    const index = getQuoteIndex();
    document.getElementById("quote").textContent = quotes[index].text;
    document.getElementById("author").textContent = quotes[index].author;
}

// 🔄 Mise à jour automatique à minuit Italie
function scheduleNextUpdate() {
    const now = new Date();

    const italyNow = new Date(
        now.toLocaleString("en-US", { timeZone: "Europe/Rome" })
    );

    const nextMidnight = new Date(italyNow);
    nextMidnight.setHours(24, 0, 0, 0);

    const diff = nextMidnight - italyNow;

    setTimeout(() => {
        displayQuote();
        scheduleNextUpdate();
    }, diff);
}

// 🚀 Lancement
displayQuote();
scheduleNextUpdate();