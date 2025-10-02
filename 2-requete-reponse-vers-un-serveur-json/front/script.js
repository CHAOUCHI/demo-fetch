

fetch("http://localhost:7000")                  // 1. Lancement de la requête HTTP
    .then(response => response.json())          // 2. Reception de la réponse HTTP
    .then(onBodyRecevied);                      // 3. Reception du body JSON

function onBodyRecevied(body_str) {
    console.log(body_str);
}