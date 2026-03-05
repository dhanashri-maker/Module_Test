
const apiKey = "hfvRIL3fy8mxQTd02C40LFUdO4WVDnxUUTFioZw0";

const container = document.getElementById("current-image-container");
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const historyList = document.getElementById("search-history");

document.addEventListener("DOMContentLoaded", () => {
  getCurrentImageOfTheDay();
  addSearchToHistory();
});

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const date = input.value;
  if (date) {
    getImageOfTheDay(date);
    saveSearch(date);
    addSearchToHistory();
  }
});


function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];
  fetchImage(currentDate);
}


function getImageOfTheDay(date) {
  fetchImage(date);
}


function fetchImage(date) {
  fetch(`https://api.nasa.gov/planetary/apod?date=${date}&api_key=${apiKey}`)
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      return res.json();
    })
    .then(data => displayImage(data))
    .catch(error => {
      container.innerHTML = `<p style="color:red;">Error loading image: ${error.message}</p>`;
      console.error(error);
    });
}


function displayImage(data) {
  if (data.media_type === "image") {
    container.innerHTML = `
      <h1>Picture On ${data.date}</h1>
      <img src="${data.url}" alt="${data.title}" />
      <h2>${data.title}</h2>
      <p>${data.explanation}</p>
    `;
  } else if (data.media_type === "video") {
    container.innerHTML = `
      <h1>Picture On ${data.date}</h1>
      <iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>
      <h2>${data.title}</h2>
      <p>${data.explanation}</p>
    `;
  } else {
    container.innerHTML = "<p>Unsupported media type.</p>";
  }
}

function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  if (!searches.includes(date)) {
    searches.push(date);
  }
  localStorage.setItem("searches", JSON.stringify(searches));
}


function addSearchToHistory() {
  historyList.innerHTML = "";
  const searches = JSON.parse(localStorage.getItem("searches")) || [];
  searches.forEach(date => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = date;
    a.href = "#";
    a.addEventListener("click", (e) => {
      e.preventDefault();
      getImageOfTheDay(date);
    });
    li.appendChild(a);
    historyList.appendChild(li);
  });
}

