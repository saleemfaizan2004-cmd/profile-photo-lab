const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

const photoInput = document.querySelector("#photoInput");
const choosePhotoButton = document.querySelector("#choosePhotoButton");
const removePhotoButton = document.querySelector("#removePhotoButton");
const photoPreview = document.querySelector("#photoPreview");
const avatarFallback = document.querySelector("#avatarFallback");
const photoStatus = document.querySelector("#photoStatus");

let currentPhotoUrl = null;

function announce(message, isError = false) {
  photoStatus.textContent = message;
  photoStatus.classList.toggle("error", isError);
}

function clearPhoto() {
  if (currentPhotoUrl) {
    URL.revokeObjectURL(currentPhotoUrl);
    currentPhotoUrl = null;
  }

  photoPreview.removeAttribute("src");
  photoPreview.hidden = true;
  avatarFallback.hidden = false;
  removePhotoButton.disabled = true;
}

choosePhotoButton.addEventListener("click", () => photoInput.click());

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  photoInput.value = "";

  if (!file) return;

  if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
    announce("Choose a JPG, PNG, or WebP image.", true);
    return;
  }

  if (file.size > MAX_PHOTO_SIZE) {
    announce("That image is larger than 5 MB. Choose a smaller file.", true);
    return;
  }

  const nextPhotoUrl = URL.createObjectURL(file);
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  currentPhotoUrl = nextPhotoUrl;
  photoPreview.src = nextPhotoUrl;
  photoPreview.hidden = false;
  avatarFallback.hidden = true;
  removePhotoButton.disabled = false;
  announce(`Photo selected: ${file.name}`);
});

photoPreview.addEventListener("error", () => {
  if (!currentPhotoUrl || photoPreview.src !== currentPhotoUrl) return;

  clearPhoto();
  announce("This file could not be displayed as an image. Choose another photo.", true);
});

removePhotoButton.addEventListener("click", () => {
  clearPhoto();
  announce("Photo removed. Your default avatar is showing.");
});
