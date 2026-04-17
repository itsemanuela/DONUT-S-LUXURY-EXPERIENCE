const endpointUrl = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWUyMGE4MTczOWY4NzAwMTU3YWIxMTgiLCJpYXQiOjE3NzY0MjE1MDUsImV4cCI6MTc3NzYzMTEwNX0.d-UHDmLof8GnNSAn4zRbu2fZXiMNS0PCHTPrfdaJ1wg";

// predno id
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const getdonuts = function () {
  fetch(endpointUrl, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then((response) => {
      if (response.ok) return response.json();
      else throw new Error("Errore nel recupero dati");
    })
    .then((donuts) => console.log("Il mio array di donuts", donuts))
    .catch((err) => console.log("Errore nella fetch", err));
};

// carico i dati nel form dopo aver prelevato il value
if (productId) {
  fetch(endpointUrl + productId, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then((res) => res.json())
    .then((donut) => {
      document.getElementById("name").value = donut.name;
      document.getElementById("description").value = donut.description;
      document.getElementById("brand").value = donut.brand;
      document.getElementById("imageUrl").value = donut.imageUrl;
      document.getElementById("price").value = donut.price;

      // Add bottoni
      document.getElementById("sfornabottone").innerText = "Aggiorna Ciambella";
      document.getElementById("delete-button").classList.remove("d-none");
    })
    .catch((err) => console.log("Errore caricamento dati modifica", err));
}

// Funzione costruttrice
const Arraydonuts = function (_name, _description, _brand, _imageUrl, _price) {
  this.name = _name;
  this.description = _description;
  this.brand = _brand;
  this.imageUrl = _imageUrl;
  this.price = _price;
};

//put se devo modificare dopo aver verificato o post per creare?
const button = document.getElementById("sfornabottone");
button.addEventListener("click", (e) => {
  e.preventDefault();

  const nome = document.getElementById("name");
  const descrizione = document.getElementById("description");
  const brand = document.getElementById("brand");
  const img = document.getElementById("imageUrl");
  const prezzo = document.getElementById("price");

  // controllo i campi vuti del form
  if (
    !nome.value ||
    !descrizione.value ||
    !brand.value ||
    !img.value ||
    !prezzo.value
  ) {
    alert("D'OH! Tutti i campi sono obbligatori!");
    return;
  }

  const ciambella = new Arraydonuts(
    nome.value,
    descrizione.value,
    brand.value,
    img.value,
    Number(prezzo.value),
  );

  const method = productId ? "PUT" : "POST";
  const finalUrl = productId ? endpointUrl + productId : endpointUrl;

  fetch(finalUrl, {
    method: method,
    body: JSON.stringify(ciambella),
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
    .then((response) => {
      if (response.ok) return response.json();
      else throw new Error("Errore nel salvataggio");
    })
    .then((data) => {
      alert(productId ? "Modifica completata!" : "Ciambella sfornata!");
      window.location.href = "./catalogo-donuts.html";
    })
    .catch((err) => console.log("Errore:", err));
});

// elimina btn
const deleteBtn = document.getElementById("delete-button");
deleteBtn.addEventListener("click", () => {
  if (confirm("Vuoi davvero eliminare questa ciambella?")) {
    fetch(endpointUrl + productId, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.ok) {
          alert("Eliminata!");
          window.location.href = "donuts.html";
        }
      })
      .catch((err) => console.log(err));
  }
});

getdonuts();

const footerYear = function () {
  const anno = document.getElementById("footer1");
  anno.innerText = new Date().getFullYear();
};
footerYear();
