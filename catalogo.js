const endpointUrl = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWUyMGE4MTczOWY4NzAwMTU3YWIxMTgiLCJpYXQiOjE3NzY0MjE1MDUsImV4cCI6MTc3NzYzMTEwNX0.d-UHDmLof8GnNSAn4zRbu2fZXiMNS0PCHTPrfdaJ1wg";

const catalogContainer = document.getElementById("donut-catalog");

const loadCatalogo = function () {
  fetch(endpointUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Errore nel caricamento dei donuts");
      }
    })
    .then((donuts) => {
      catalogContainer.innerHTML = "";

      let cardsHTML = "";

      donuts.forEach((donut) => {
        cardsHTML += `
          <div class="col">
            <div class="card h-100 shadow-sm border-0">
              <img 
                src="${donut.imageUrl}" 
                class="card-img-top" 
                style="height: 200px; object-fit: cover; cursor: pointer;" 
                onclick="window.location.href='./dettaglio.html?id=${donut._id}'"
                alt="${donut.name}"
              >
              <div class="card-body d-flex flex-column text-center">
                <h5 class="card-title fw-bold">${donut.name}</h5>
                <p class="card-text text-muted small">${donut.brand}</p>
                <p class="fs-5 fw-bold text-primary mt-auto">${donut.price}€</p>
                
                <div class="d-grid gap-2">
                  <a href="./dettaglio.html?id=${donut._id}" class="btn btn-info btn-sm">Vedi Dettagli</a>
                  <a href="./backoffice.html?id=${donut._id}" class="btn btn-warning btn-sm">Modifica</a>
                </div>
              </div>
            </div>
          </div>
        `;
      });

      catalogContainer.innerHTML = cardsHTML;
    })
    .catch((err) => {
      console.error("D'OH! Errore:", err);
      catalogContainer.innerHTML = `<p class="text-center text-white">Errore nel caricamento delle ciambelle...</p>`;
    });
};

const audio = document.getElementById("intro-sound");

document.addEventListener(
  "click",
  () => {
    console.log("Tentativo di riproduzione...");
    audio
      .play()
      .then(() => console.log("Audio in riproduzione!"))
      .catch((err) => console.error("Errore riproduzione:", err));
  },
  { once: true },
);

loadCatalogo();

const footerYear = function () {
  const anno = document.getElementById("footer1");
  anno.innerText = new Date().getFullYear();
};
footerYear();
