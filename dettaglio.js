const endpointUrl = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWUyMGE4MTczOWY4NzAwMTU3YWIxMTgiLCJpYXQiOjE3NzY0MjE1MDUsImV4cCI6MTc3NzYzMTEwNX0.d-UHDmLof8GnNSAn4zRbu2fZXiMNS0PCHTPrfdaJ1wg";

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (productId) {
  fetch(endpointUrl + productId, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (response.ok) return response.json();
      else throw new Error("Prodotto non trovato");
    })
    .then((donut) => {
      const container = document.getElementById("donut-detail-content");
      container.innerHTML = `
        <div class="col-md-6">
            <img src="${donut.imageUrl}" class="img-fluid rounded shadow">
        </div>
        <div class="col-md-6 text-white">
            <h1 class="display-3">${donut.name}</h1>
            <p class="lead">${donut.description}</p>
            <h2 class="text-warning">${donut.price}€</h2>
            <p><strong>Marca:</strong> ${donut.brand}</p>
            <hr>
            <a href="./catalogo-donuts.html" class="btn btn-outline-light">Indietro</a>
            <a href="./backoffice.html?id=${donut._id}" class="btn btn-warning">Modifica</a>
        </div>
      `;
      //ok
    })
    .catch((err) => console.log("Errore:", err));
} else {
  window.location.href = "catalogo-donuts.html";
}

const footerYear = function () {
  const anno = document.getElementById("footer1");
  anno.innerText = new Date().getFullYear();
};
footerYear();
