import { fetchData } from "./repositories/repository.mjs";

const myData = await fetchData("../src/data/users.json");

console.log("My Data: ", myData.freelances);

function getData() {
  const users = document.querySelector("#freelance");
  myData.freelances.forEach((freelance) => {
    let card = `
        <div class="w-70 h-80 rounded-lg bg-white-200 inset-shadow-sm shadow-md mt-5 mb-5 font-serif">
        <figure class="mt-2 place-items-center">
        <img src="${freelance.photo}" class="w-25 rounded-full border-2 border-solid border-green-400">
        </figure>
        <h4 class="ml-2 mt-5 font-semibold"> ${freelance.nom}</h4>
        <p class="ml-2 mt-5">${freelance.specialisation}</p>
        <h6 class="ml-2 mt-5 font-semibold">⭐ ${freelance.note_moyenne}</h6>
        <div class="flex justify-center mt-5">
        <button class="my-button bg-green-400 hover:bg-green-600 w-50 rounded text-white"> voir profil</button>
        </div>
        </div>
        `;

    users.innerHTML += card;
    console.log(card);
  });
  const buttons = document.querySelectorAll(".my-button");
  const detaille = document.querySelector("#detaille");

  buttons.forEach((button, index) => {
    button.addEventListener("click", function (event) {
      users.innerHTML = ``;
      for (let [cle, freelance] of Object.entries(myData.freelances)) {
        let competence = freelance.competences
          .map((competences) => `<div class="bg-green-400 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-button hover:bg-green-700">${competences}</div>`)
          .join("");
        let projets = freelance.projets
          .map(
            (projet) => `<div class="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-card hover:shadow-lg transition-shadow p-6">
                <div class="flex items-start justify-between mb-4">
                  <div cass="flex-1">
                    <h3 class="text-lg font-bold text-gray-950 mb-2">${projet.nom}</h3>
                    <p class="text-sm opacity-55">${projet.annee}</p>
                  </div>
                </div>
                <p class="text-gray-950 text-sm mb-4 leading-relaxed">${projet.description}</p>
                <button class="w-full flex items-center justify-center gap-2 bg-green-100 text-green-400 font-semibold py-2 rounded-lg border border-green-400 hover:bg-green-50 transition-colors">
                  Voir plus
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
                </button>
              </div>`
          )
          .join("");
        let avis = freelance.avis
          .map(
            (avis) => `<div class="flex-1">
                    <div class="flex items-center justify-between mb-2">
                      <h4 class="">${avis.client}</h4>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class=""><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class=""><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class=""><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class=""><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class=""><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                    </div>
                    <p class="">${avis.commentaire}</p>
                  </div>`
          )
          .join("");
        if (cle == index) {
          console.log(cle);
          let cardDetaille = `
      <header class="border-b border-gray-50 bg-white">
        <div class="max-w-6xl mx-auto px-4 py-8">
          <div class="flex items-center gap-8">
            <div class="flex-shrink-0">
              <img src="${freelance.photo}" class="w-32 h-32 rounded-full object-cover border-4 border-green-400"/>
            </div>
            <div class="flex-1">
              <h2 class="text-4xl font-bold text-gray-950 mb-2">${freelance.nom}</h2>
              <p class="text-xl text-green-400 font-semibold mb-3">${freelance.specialisation}</p>
              <div class="flex items-center gap-4 mb-4">
                <div class="flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-400 fill-green-400"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-400 fill-green-400"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-400 fill-green-400"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-400 fill-green-400"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-400"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                </div>
                  <span class="text-gray-950 font-medium">
                  ${freelance.note_moyenne}
                  (${freelance.avis.length} avis)
                  </span>
              </div>
              <div class="flex gap-4">
                <button class="px-8 py-3 bg-green-400 text-white font-semibold rounded-lg shadow-button hover:bg-green-700 transition-colors">
                  Contacter
                </button>
                <button class="px-8 py-3 bg-green-100 text-green-400 font-semibold rounded-lg border-2 shadow-button hover:bg-green-50 transition-colors">
                  Engager maintenant
                </button>
                <svg xmlns="http://www.w3.org/2000/svg" height="50" width="35" viewBox="0 0 576 512"><!--!Font Awesome Free v5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path fill="#05df72" d="M402.3 344.9l32-32c5-5 13.7-1.5 13.7 5.7V464c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V112c0-26.5 21.5-48 48-48h273.5c7.1 0 10.7 8.6 5.7 13.7l-32 32c-1.5 1.5-3.5 2.3-5.7 2.3H48v352h352V350.5c0-2.1.8-4.1 2.3-5.6zm156.6-201.8L296.3 405.7l-90.4 10c-26.2 2.9-48.5-19.2-45.6-45.6l10-90.4L432.9 17.1c22.9-22.9 59.9-22.9 82.7 0l43.2 43.2c22.9 22.9 22.9 60 .1 82.8zM460.1 174L402 115.9 216.2 301.8l-7.3 65.3 65.3-7.3L460.1 174zm64.8-79.7l-43.2-43.2c-4.1-4.1-10.8-4.1-14.8 0L436 82l58.1 58.1 30.9-30.9c4-4.2 4-10.8-.1-14.9z"/></svg>
              </div>
            </div>
          </div>
        </div>
      </header>
      <section class="bg-white py-12 border-b border-gray-50">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-2xl font-bold text-gray-950 mb-6">À propos</h2>
          <div class="grid gap-8 lg:grid-cols-3">
            <div class="lg:col-span-2">
              <p class="text-gray-950 text-lg leading-relaxed">${freelance.bio}</p>
            </div>
          </div>
        </div>
      </section>
      <section class="bg-gray-100 py-12 border-b border-gray-100">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-2xl font-bold text-gray-950 mb-8">Compétences</h2>
          <div class="flex fex-wrap gap-3">
            ${competence}
          </div>
        </div>
      </section>
      <section class="bg-white py-12 border-b border-gray-50">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-2xl font-bold text-gray-950 mb-8">Portfolio</h2>
          <div class="grid md:grid-cols-2 gap-6">
            ${projets}
          </div>
        </div>
      </section>
      <section class="bg-gray-100 py-12 border-b border-gray-50">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-2xl font-bold text-gray-950 mb-8 text-center">Tarifs</h2>
          <div class="max-w-md mx-auto">
            <div class="bg-white border-2 border-green-400 rounded-lg shadow-lg overflow-hidden">
              <div class="bg-green-400 text-white py-4 px-8 text-center">
                <h3 class="text-2xl font-bold">Tarif Horaire</h3>
              </div>
              <div class="p-8 text-center">
                <div class="mb-6">
                  <span class="text-5xl font-bold text-green-400">$${freelance.tarif_horaire}</span>
                  <span class="text-gray-950 text-lg ml-2">/heure</span>
                </div>
                <button class="w-full py-3 bg-green-400 text-white font-semibold rounded-lg hover:bg-green-700">
                  Engager maintenant
                </button>
                <p class="text-gray-950 text-sm mt-6 leading-relaxed">
                  Disponible pour des projets full-stack incluant développement frontend et backend, architecture logicielle, et consulting technique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="bg-white py-12 border-b border-gray-50">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-2xl font-bold text-gray-950 mb-8">Avis Clients</h2>
          <div class="space-y-6">
              <div class="border-b border-gray-50 pb-6">
                <div class="flex items-start gap-4">
                  ${avis}
                </div>
              </div>
          </div>
        </div>
      </section>
            `;
          detaille.innerHTML = cardDetaille;
        }
      }
      console.log("Button clicked:", this, index);
    });
  });
  
}

getData();
