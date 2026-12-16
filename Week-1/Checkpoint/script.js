const form = document.querySelector("form");
const grid = document.querySelector(".cards");
const sentinel = document.querySelector("#sentinel");
const msg = document.querySelector("#msg");

let favs = JSON.parse(localStorage.getItem("favs")) || [];
let cars = [];
let list = [];
let count = 0;

async function loadCars() {
  msg.textContent = "Loading cars...";

  try {
    const res = await fetch("cars.json");
    if (!res.ok) {
      throw new Error("Status " + res.status);
    }

    cars = await res.json();
    list = cars;
    msg.textContent = "";
    addCards();
  } catch (err) {
    msg.textContent = "Could not load cars. Please try again later.";
  }
}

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

function debounce(fn, wait) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(fn, wait);
  };
}

function applyFilters() {
  const make = form.make.value.trim().toLowerCase();
  const price = Number(form.price.value);
  const year = Number(form.year.value);
  const sort = form.sort.value;

  list = cars.filter(function (car) {
    if (make && !car.make.toLowerCase().includes(make)) return false;
    if (price && car.price > price) return false;
    if (year && car.year !== year) return false;
    return true;
  });

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  grid.innerHTML = "";
  count = 0;
  addCards();
}

form.addEventListener("input", debounce(applyFilters, 300));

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

loadCars();
