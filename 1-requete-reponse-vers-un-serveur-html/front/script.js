

fetch("http://localhost:7000")                  // 1. Lancement de la requête HTTP
    .then(response => response.text())          // 2. Reception de la réponse HTTP
    .then(onBodyRecevied);                      // 3. Reception du bodyHTML

function onBodyRecevied(body_str) {
    console.log(body_str);
}