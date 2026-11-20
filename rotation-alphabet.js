
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const phrase = document.getElementById("phrase");
const rotationInput = document.getElementById("rotation");
const messageRecu = document.getElementById("message-recu");

const chiffrerButton = document.getElementById("chiffrer");
const dechiffrerButton = document.getElementById("dechiffrer");

const messageChiffrer = document.getElementById("message-chiffre");
const messageDechiffrer = document.getElementById("lectures");

chiffrerButton.onclick = () => {
    const rotation = Number(rotationInput.value);

    messageChiffrer.value = rotateText(phrase.value, rotation);
};

dechiffrerButton.onclick = () => {
    const texte = messageRecu.value;
    
    messageDechiffrer.innerHTML = "";

    for (let rotation = 0; rotation < 26; rotation++) {
        const resultat = rotateText(texte, -rotation);

        const li = document.createElement("li");
        li.textContent = `Rotation ${rotation} : ${resultat}`;

        messageDechiffrer.appendChild(li);
    }
};

function rotateText(text, rotation) {
    return text.toUpperCase().split("").map(letter => {
        const index = alphabet.indexOf(letter);

        if (index === -1) return letter;

        const newIndex = (index + rotation + 26) % 26;

        return alphabet[newIndex];
    }).join("");
}
