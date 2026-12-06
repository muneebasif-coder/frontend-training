const makes = ["Toyota", "Honda", "Suzuki", "Kia", "Toyota", "Honda"];
const models = ["Corolla", "Civic", "Swift", "Sportage", "Yaris", "City"];

const cars = [];
for (let i = 0; i < 100; i++) {
  cars.push({
    id: i + 1,
    make: makes[i % 6],
    model: models[i % 6],
    year: 2017 + (i % 5),
    price: 8000 + i * 150,
    km: 10000 + i * 900,
  });
}

const form = document.querySelector("form");
const grid = document.querySelector(".cards");
const sentinel = document.querySelector("#sentinel");

let favs = JSON.parse(localStorage.getItem("favs")) || [];
let list = cars;
let count = 0;

function addCards() {
  const next = list.slice(count, count + 20);
  let html = "";

  next.forEach(function (car) {
    let btnText = "Add to favourites";
    if (favs.includes(car.id)) {
      btnText = "Remove from favourites";
    }

    html += `
      <article class="card">
        <h3><a href="#">${car.make} ${car.model}</a></h3>
        <p class="price">$${car.price}</p>
        <p>${car.year}, ${car.km} km</p>
        <button class="fav" data-id="${car.id}">${btnText}</button>
      </article>`;
  });

  grid.innerHTML += html;
  count = count + next.length;
}

form.addEventListener("input", function () {
  const make = form.make.value;
  const price = Number(form.price.value);
  const year = Number(form.year.value);

  list = cars.filter(function (car) {
    if (make && car.make.toLowerCase() !== make) return false;
    if (price && car.price > price) return false;
    if (year && car.year !== year) return false;
    return true;
  });

  grid.innerHTML = "";
  count = 0;
  addCards();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
});

grid.addEventListener("click", function (e) {
  if (!e.target.classList.contains("fav")) return;

  const id = Number(e.target.dataset.id);

  if (favs.includes(id)) {
    favs.splice(favs.indexOf(id), 1);
    e.target.textContent = "Add to favourites";
  } else {
    favs.push(id);
    e.target.textContent = "Remove from favourites";
  }

  localStorage.setItem("favs", JSON.stringify(favs));
});

const observer = new IntersectionObserver(function (entries) {
  if (entries[0].isIntersecting) {
    addCards();
  }
});

observer.observe(sentinel);

addCards();
