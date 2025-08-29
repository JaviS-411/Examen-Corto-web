
const toggleLayoutButton = document.getElementById("toggle-layout-button");
const contentLayout = document.getElementById("content-layout");

toggleLayoutButton.addEventListener("click", () => {
  if (contentLayout.style.flexDirection === "column") {
    contentLayout.style.flexDirection = "row";
  } else {
    contentLayout.style.flexDirection = "column";
  }
});

const changeTitleButton = document.getElementById("change-title-button");
const mainTitle = document.getElementById("main-title");

changeTitleButton.addEventListener("click", () => {
  if (mainTitle.innerText === "HTML & CSS: Curso práctico avanzado") {
    mainTitle.innerText = "Easter egg: ¡Has encontrado el título secreto!";
  } else {
    mainTitle.innerText = "HTML & CSS: Curso práctico avanzado";
  }
});


const changeDescriptionStyleButton = document.getElementById("change-description-style-button");
const descriptionTitle = document.getElementById("description-title");
const descriptionParagraphs = document.querySelectorAll(".columna.derecha p");

changeDescriptionStyleButton.addEventListener("click", () => {
  descriptionTitle.style.color = "red";
  descriptionParagraphs.forEach((p) => {
    p.style.fontFamily = "Courier New";
    p.style.color = "blue";
  });
});


const addImageButton = document.getElementById("add-image-button");
const imageContainer = document.getElementById("image-container");

addImageButton.addEventListener("click", () => {
  const imageElement = document.createElement("img");
  imageElement.src = "Imagen/Imagen.png";
  imageElement.alt = "Imagen";
  imageElement.style.marginTop = "20px";
  imageElement.style.width = "100%";
  imageContainer.appendChild(imageElement);
});