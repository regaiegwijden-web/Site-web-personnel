const Q = [
    ["Quel composant est considéré comme le « cerveau » de l'ordinateur ?", ["Le processeur", "L'écran", "Le clavier"], 0],
    ["Lequel est un périphérique d'entrée ?", ["L'imprimante", "Le clavier", "Le haut-parleur"], 1],
    ["Lequel est un périphérique de sortie ?", ["La souris", "Le scanner", "L'écran"], 2],
    ["Que signifie RAM ?", ["La mémoire vive", "Le disque dur", "La carte graphique"], 0],
    ["Lequel est un système d'exploitation ?", ["Word", "Windows", "Google"], 1],
    ["Lequel est un navigateur web ?", ["Google Chrome", "Excel", "Linux"], 0],
    ["Lequel est un langage de programmation ?", ["HDMI", "USB", "Python"], 2],
    ["Que signifie HTML ?", ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language"], 0],
    ["À quoi sert un antivirus ?", ["À accélérer l'écran", "À protéger l'ordinateur contre les logiciels malveillants", "À écrire des documents"], 1],
    ["Combien de bits contient un octet ?", ["4", "16", "8"], 2]
];

document.getElementById("questions").innerHTML = Q.map(([q, choix], i) =>
    `<fieldset><legend><b>${i + 1}. ${q}</b></legend>` +
    choix.map((c, j) => `<label><input type="radio" name="q${i}" value="${j}" required> ${c}</label>`).join("") +
    `</fieldset>`).join("");


document.getElementById("quiz").addEventListener("submit", function (e) {
    e.preventDefault();
    let note = 0;
    Q.forEach(([q, choix, bonne], i) => {
        const rep = document.querySelector(`input[name="q${i}"]:checked`);
        if (Number(rep.value) === bonne) note++;
    });
    const corrige = Q.map(([q, choix, bonne]) => `<li>${q} <b>${choix[bonne]}</b></li>`).join("");
    document.getElementById("resultat").innerHTML =
        `<article><h2>Votre note : ${note} / ${Q.length}</h2><ol>${corrige}</ol></article>`;
});
