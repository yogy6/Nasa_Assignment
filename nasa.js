const apiKey = "Jvh25LcTaHR2IHeCLvTTV2eOqbK5WMrd4cWvry2Z";
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const imageContainer = document.getElementById("current-image-container");
const searchHistoryList = document.getElementById("search-history");

document.addEventListener("DOMContentLoaded", () => {
  const today = new Date().toISOString().split("T")[0];
  input.max = today;
  renderDefaultImage();
  // getCurrentImageOfTheDay();
  addSearchToHistory();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const date = input.value;
  if (date) {
    getImageOfTheDay(date);
  }
});

function renderDefaultImage() {
  const data = {
    date: "2023-03-30",
    title: "NGC 4372 and the Dark Doodad",
    explanation:
      "The delightful Dark Doodad Nebula drifts through southern skies, a tantalizing target for binoculars toward the small constellation Musca, The Fly. The dusty cosmic cloud is seen against rich starfields just south of the Coalsack Nebula and the Southern Cross. Stretching for about 3 degrees across the center of this telephoto field of view, the Dark Doodad is punctuated near its southern tip (upper right) by yellowish globular star cluster NGC 4372. Of course NGC 4372 roams the halo of our Milky Way Galaxy, a background object some 20,000 light-years away and only by chance along our line-of-sight to the Dark Doodad. The Dark Doodad's well defined silhouette belongs to the Musca molecular cloud, but its better known alliterative moniker was first coined by astro-imager and writer Dennis di Cicco in 1986 while observing Comet Halley from the Australian outback. The Dark Doodad is around 700 light-years distant and over 30 light-years long.",
    url: "https://apod.nasa.gov/apod/image/2303/Doodad200mmAPOD1024crop.jpg",
  };

  imageContainer.innerHTML = `
    <h3>Picture on ${data.date}</h3>
    <img src="${data.url}" alt="${data.title}">
    <h2>${data.title}</h2>
    <p>${data.explanation}</p>
  `;
}

function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];
  fetchImage(currentDate, false);
}

function getImageOfTheDay(date) {
  fetchImage(date);
  saveSearch(date);
  addSearchToHistory();
}

function fetchImage(date, showDateHeading = true) {
  const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.media_type !== "image") {
        imageContainer.innerHTML = `<p>No image available for ${date}</p>`;
        return;
      }

      imageContainer.innerHTML = `
        ${showDateHeading ? `<h3>Picture on ${data.date}</h3>` : ""}
        <img src="${data.url}" alt="${data.title}">
        <h2>${data.title}</h2>
        <p>${data.explanation}</p>
      `;
    })
    .catch((err) => {
      console.error(err);
      imageContainer.innerHTML = `<p>Failed to fetch image for ${date}. Please try again later.</p>`;
    });
}

function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem("searches", JSON.stringify(searches));
  }
}

function addSearchToHistory() {
  searchHistoryList.innerHTML = "";
  const searches = JSON.parse(localStorage.getItem("searches")) || [];

  searches.forEach((date) => {
    const li = document.createElement("li");
    li.textContent = date;
    li.addEventListener("click", () => {
      fetchImage(date);
    });
    searchHistoryList.appendChild(li);
  });
}
