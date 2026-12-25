
const scrapbookBoard = document.querySelector("#scrapbookBoard");
const photoLightbox = document.querySelector("#photoLightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
const closeLightbox = document.querySelector("#closeLightbox");

const memories = [
  { file: "photo1.jpg", caption: "HAPPY BIRTHDAY" },
  { file: "photo2.jpg", caption: "one of my favourites" },
  { file: "photo3.jpg", caption: "cutes moment and earliest outing i guess" },
  { file: "photo4.jpg", caption: "THE NICEST PHOTO" },
  { file: "photo5.jpg", caption: "WHOSE THAT PRETTY GIRL" },
  { file: "photo6.jpg", caption: "LOWK i look cute and u look even cuter" },
  { file: "photo7.jpg", caption: "puffy face" },
  { file: "photo8.jpg", caption: "chalet chalet" },
  { file: "photo9.jpg", caption: "my favourite girl" },
  { file: "photo10.jpg", caption: "yay my bday celebration" },
  { file: "photo11.jpg", caption: "best photo" },
  { file: "photo12.jpg", caption: "veitnam is the bestt" },
  { file: "photo13.jpg", caption: "white suits us very well" },
  { file: "photo14.jpg", caption: "first running " },
  { file: "photo15.jpg", caption: "hohoho tht day i was in a bad mood" },
  { file: "photo16.jpg", caption: "our first hike" },
  { file: "photo17.jpg", caption: "CNY heheh" },
  { file: "photo18.jpg", caption: "our fav jewel poses" },
  { file: "photo19.jpg", caption: "press on nails exp" },
  { file: "photo20.jpg", caption: "to many more memories!" }
];

function createScrapbook() {
  memories.forEach((memory, index) => {
    const card = document.createElement("div");
    card.className = "scrapbook-item";

    const rotations = [-4, 3, -2, 4, -3, 2];
    card.style.setProperty(
      "--rotation",
      `${rotations[index % rotations.length]}deg`
    );

    const tape = document.createElement("span");
    tape.className = "washi-tape";

    const image = document.createElement("img");
    image.src = `assets/photos/${memory.file}`;
    image.alt = `Memory ${index + 1}`;
    image.loading = "lazy";

    image.onerror = () => {
      console.warn(`Unable to load ${memory.file}`);
      card.remove();
    };

    card.appendChild(tape);
    card.appendChild(image);

    if (memory.caption) {
      const caption = document.createElement("p");
      caption.className = "scrapbook-caption";
      caption.textContent = memory.caption;
      card.appendChild(caption);
    }

    card.addEventListener("click", () => {
      lightboxImage.src = image.src;
      lightboxCaption.textContent =
        memory.caption || "A little memory ♡";
      photoLightbox.hidden = false;
    });

    scrapbookBoard.appendChild(card);
  });
}

createScrapbook();

// Close enlarged photo
function closePhoto() {
  photoLightbox.hidden = true;
  lightboxImage.src = "";
}

closeLightbox.addEventListener("click", closePhoto);

photoLightbox.addEventListener("click", (event) => {
  if (event.target === photoLightbox) {
    closePhoto();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePhoto();
  }
});
