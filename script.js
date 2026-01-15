const photosContainer = document.getElementById("photosContainer");
const fetchPhotosBtn = document.getElementById("fetchPhotos");
const grayscaleToggle = document.getElementById("grayscaleToggle");

const PHOTOS_COUNT = 4;

async function fetchPicsumPhotos(count) {
  try {
    const page = Math.floor(Math.random() * 100) + 1;
    const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${count}`);
    if (!response.ok) throw new Error("Failed to fetch photos");
    const data = await response.json();
    return data;
  } catch (err) {
    console.error(err);
    return [];
  }
}

function renderPhotos(photos) {  
  photosContainer.innerHTML = "";

  photos.forEach(photo => {
    const box = document.createElement("div");
    box.className = "photo-box";

    const img = document.createElement("img");
    img.src = `https://picsum.photos/id/${photo.id}/600/450`;
    img.alt = photo.author;

    const info = document.createElement("div");
    info.className = "photo-info";
    info.innerHTML = `
      <div>${photo.author}</div>
      <a href="${photo.url}" target="_blank" rel="noopener noreferrer">${photo.url}</a>
    `;

    box.appendChild(img);
    box.appendChild(info);

    photosContainer.appendChild(box);
  });

  updateGrayscale();
}

function updateGrayscale() {
  if (grayscaleToggle.checked) {
    photosContainer.classList.add("grayscale");
  } else {
    photosContainer.classList.remove("grayscale");
  }
}

grayscaleToggle.addEventListener("change", updateGrayscale);

fetchPhotosBtn.addEventListener("click", async () => {
  fetchPhotosBtn.disabled = true;
  fetchPhotosBtn.textContent = "Loading...";
  const photos = await fetchPicsumPhotos(PHOTOS_COUNT);
  if (photos.length > 0) {
    renderPhotos(photos);
  } else {
    photosContainer.innerHTML = "<p>Failed to load photos. Try again later.</p>";
  }
  fetchPhotosBtn.disabled = false;
  fetchPhotosBtn.textContent = "Fetch New Photos";
});

window.addEventListener("load", async () => {
  fetchPhotosBtn.disabled = true;
  fetchPhotosBtn.textContent = "Loading...";
  const photos = await fetchPicsumPhotos(PHOTOS_COUNT);
  if (photos.length > 0) {
    renderPhotos(photos);
  } else {
    photosContainer.innerHTML = "<p>Failed to load photos. Try again later.</p>";
  }
  fetchPhotosBtn.disabled = false;
  fetchPhotosBtn.textContent = "Fetch New Photos";
});
  