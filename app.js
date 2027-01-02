const photoInput = document.querySelector("#photo-input");
const photoImage = document.querySelector(".avatar-image");
const photoFallback = document.querySelector(".avatar-fallback");
const removePhotoButton = document.querySelector("#remove-photo");
const photoError = document.querySelector("#photo-error");

const maxFileSize = 5 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
let currentObjectUrl = null;

function showError(message) {
  photoError.textContent = message;
  photoError.hidden = false;
}

function clearError() {
  photoError.textContent = "";
  photoError.hidden = true;
}

function clearPhoto() {
  photoImage.removeAttribute("src");
  photoImage.hidden = true;
  photoFallback.hidden = false;
  removePhotoButton.disabled = true;
  photoInput.value = "";

  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
  }
}

photoInput.addEventListener("change", () => {
  clearError();

  const file = photoInput.files?.[0];
  if (!file) return;

  if (!allowedTypes.has(file.type)) {
    showError("Choose a JPG, PNG, or WebP image.");
    photoInput.value = "";
    return;
  }

  if (file.size > maxFileSize) {
    showError("The photo must be 5 MB or smaller.");
    photoInput.value = "";
    return;
  }

  const nextObjectUrl = URL.createObjectURL(file);
  photoImage.onload = () => {
    if (photoImage.src !== nextObjectUrl) return;

    if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = nextObjectUrl;
    photoImage.hidden = false;
    photoFallback.hidden = true;
    removePhotoButton.disabled = false;
  };
  photoImage.onerror = () => {
    if (photoImage.src !== nextObjectUrl) return;

    URL.revokeObjectURL(nextObjectUrl);
    if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
    photoImage.removeAttribute("src");
    photoImage.hidden = true;
    photoFallback.hidden = false;
    removePhotoButton.disabled = true;
    showError("This image could not be opened. Choose another photo.");
  };
  photoImage.src = nextObjectUrl;
});

removePhotoButton.addEventListener("click", () => {
  clearPhoto();
  clearError();
});
