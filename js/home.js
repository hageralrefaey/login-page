
let images = document.querySelectorAll(".slides");
let modal = document.getElementById("imageModal");
let modalImg = document.getElementById("modalImage");
let nextBtn = document.getElementById("nextBtn");
let closeBtn = document.getElementById("closeModal");

let currentIndex = 0;
let imageSources = [];


images.forEach((img, index) => {
  imageSources.push(img.src);
  img.addEventListener("click", () => {
    currentIndex = index;
    modal.style.display = "block";
    modalImg.src = img.src;
  });
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % imageSources.length;
  modalImg.src = imageSources[currentIndex];
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});
