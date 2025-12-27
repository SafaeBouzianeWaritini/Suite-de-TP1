// --- Exercice 2 : Validation Email ---
function verifierEmail() {
    const email = document.getElementById('emailInput').value;
    const res = document.getElementById('resultatEmail');
    
    // Vérification : au moins un caractère avant @, présence de @, et un point après @
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    if (regex.test(email)) {
        res.innerHTML = "L'email est valide.";
        res.style.color = "green";
    } else {
        res.innerHTML = "L'email est invalide.";
        res.style.color = "red";
    }
}

// --- Exercice 3 : Trier une liste ---
function trier(liste) {
    // Utilisation de la méthode sort avec une fonction de comparaison pour les nombres
    return liste.sort((a, b) => a - b);
}

function afficherTri() {
    const maListe = [45, 2, 89, 12, 7, 33];
    const listeTriee = trier(maListe);
    document.getElementById('resultatTri').innerHTML = "Liste triée : " + listeTriee.join(", ");
}

// --- Exercice 4 : Somme de temps ---
function calculerSommeTemps() {
    // Récupération des valeurs (conversion en nombre avec + ou Number())
    const h1 = +document.getElementById('h1').value || 0;
    const m1 = +document.getElementById('m1').value || 0;
    const s1 = +document.getElementById('s1').value || 0;

    const h2 = +document.getElementById('h2').value || 0;
    const m2 = +document.getElementById('m2').value || 0;
    const s2 = +document.getElementById('s2').value || 0;

    const h3 = +document.getElementById('h3').value || 0;
    const m3 = +document.getElementById('m3').value || 0;
    const s3 = +document.getElementById('s3').value || 0;

    // 1. Tout convertir en secondes
    let totalSecondes = (h1 + h2 + h3) * 3600 + (m1 + m2 + m3) * 60 + (s1 + s2 + s3);

    // 2. Convertir les secondes totales en Jours, Heures, Minutes, Secondes
    const jours = Math.floor(totalSecondes / (24 * 3600));
    totalSecondes %= (24 * 3600);

    const heures = Math.floor(totalSecondes / 3600);
    totalSecondes %= 3600;

    const minutes = Math.floor(totalSecondes / 60);
    const secondes = totalSecondes % 60;

    // 3. Affichage
    document.getElementById('resJ').value = jours;
    document.getElementById('resH').value = heures;
    document.getElementById('resM').value = minutes;
    document.getElementById('resS').value = secondes;
}

function effacerFormulaire() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.value = "");
    document.getElementById('resultatEmail').innerHTML = "";
    document.getElementById('resultatTri').innerHTML = "";
}