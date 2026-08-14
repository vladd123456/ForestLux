// ForestLux Orhei — date despre case + navigare pe pagina "Case"

var IMAGES = [
  { src: "images/1000020307.jpg", alt: "Fațada casei cu placare din lemn" },
  { src: "images/1000020311.jpg", alt: "Aleea interioară dintre townhouse-uri" },
  { src: "images/1000020319.jpg", alt: "Terasa privată a casei" },
  { src: "images/1000020322.jpg", alt: "Planul de compartimentare parter și etaj" }
];

var IMAGES_3 = [
  { src: "images/1000020310.jpg", alt: "Fațada townhouse-ului cu 3 nivele la apus" },
  { src: "images/1000020329.jpg", alt: "Vedere laterală a townhouse-urilor cu 3 nivele" },
  { src: "images/1000020318.jpg", alt: "Balconul cu priveliște spre pădure" },
  { src: "images/1000020308.jpg", alt: "Planul pe demisol, parter și etaj" }
];

var HOUSES = [
  {
    id: "townhouse-2-nivele",
    name: "Townhouse 2 nivele",
    levels: "2 nivele",
    price: "99.000 €",
    short: "Compactă, intimă și extrem de practică — ideală pentru familii tinere.",
    description:
      "Varianta cu 2 nivele este gândită pentru un trai simplu și confortabil: la parter un living luminos deschis spre bucătărie și terasă, iar la etaj dormitoarele și baia. Casa are parcare proprie și priveliște directă spre pădure.",
    specs: [
      ["Nivele", "2"],
      ["Dormitoare", "3"],
      ["Băi", "2"],
      ["Parcare", "Loc propriu"]
    ],
    features: [
      "Living spațios și luminos",
      "Bucătărie deschisă",
      "Terasă privată spre pădure",
      "Balcon la etaj",
      "Finisaje moderne"
    ],
    images: IMAGES
  },
  {
    id: "townhouse-3-nivele",
    name: "Townhouse 3 nivele",
    levels: "3 nivele",
    price: "149.000 €",
    short: "Spațiu generos pentru fiecare membru al familiei, cu 3 dormitoare.",
    description:
      "Varianta cu 3 nivele oferă spațiu în plus pentru familiile mari: zonă de zi generoasă, trei dormitoare primitoare, două băi moderne, terasă și balcon cu priveliște superbă spre pădure. Perfectă dacă ai nevoie și de un birou acasă.",
    specs: [
      ["Nivele", "3"],
      ["Dormitoare", "3"],
      ["Băi", "2"],
      ["Parcare", "Loc propriu"]
    ],
    features: [
      "Living mare și luminos",
      "3 dormitoare spațioase",
      "Compartimentare modernă",
      "Terasă și balcon cu priveliște",
      "Zonă liniștită lângă pădure"
    ],
    images: IMAGES_3
  }
];

document.addEventListener("DOMContentLoaded", function () {
  var list = document.getElementById("house-list");
  if (!list) return;

  var listView = document.getElementById("list-view");
  var detailView = document.getElementById("detail-view");

  HOUSES.forEach(function (house) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "house-card";
    card.innerHTML =
      '<div class="house-card-media">' +
        '<img src="' + house.images[0].src + '" alt="' + house.images[0].alt + '" loading="lazy" />' +
        '<span class="price-badge">' + house.price + '</span>' +
      '</div>' +
      '<div class="body">' +
        '<p class="eyebrow">' + house.levels + "</p>" +
        "<h2>" + house.name + "</h2>" +
        "<p>" + house.short + "</p>" +
        '<span class="link-accent">Vezi detalii →</span>' +
      "</div>";
    card.addEventListener("click", function () {
      showDetail(house);
    });
    list.appendChild(card);
  });

  function showDetail(house) {
    detailView.innerHTML =
      '<button class="back" type="button">← Înapoi la case</button>' +
      '<div class="detail">' +
        "<div>" +
          '<img class="main-img" src="' + house.images[0].src + '" alt="' + house.images[0].alt + '" />' +
          '<div class="thumbs">' +
            house.images.slice(1).map(function (i) {
              return '<img src="' + i.src + '" alt="' + i.alt + '" loading="lazy" />';
            }).join("") +
          "</div>" +
        "</div>" +
        "<div>" +
          '<p class="eyebrow">' + house.levels + "</p>" +
          '<div class="detail-title-row">' +
            "<h1>" + house.name + "</h1>" +
            '<span class="price-tag">' + house.price + '</span>' +
          "</div>" +
          "<p>" + house.description + "</p>" +
          '<dl class="specs">' +
            house.specs.map(function (s) {
              return '<div class="spec"><dt>' + s[0] + "</dt><dd>" + s[1] + "</dd></div>";
            }).join("") +
          "</dl>" +
          "<h2>Dotări</h2>" +
          '<ul class="features">' +
            house.features.map(function (f) { return "<li>" + f + "</li>"; }).join("") +
          "</ul>" +
          '<div class="panel" style="margin-top:1.5rem">' +
            "<p>Rezervări și detalii în faza de construcție:</p>" +
            '<a class="btn btn-accent block" href="tel:076747777">076747777</a>' +
          "</div>" +
        "</div>" +
      "</div>";

    detailView.querySelector(".back").addEventListener("click", function () {
      detailView.hidden = true;
      listView.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    listView.hidden = true;
    detailView.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});
