let currentIndex = 0;
let galleryImages = [];

window.onload = function () {
    galleryImages = document.querySelectorAll(".gallery img");
};

function openLightbox(imageSrc) {

    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = imageSrc;

    galleryImages.forEach((img, index) => {
        if (img.src === imageSrc) {
            currentIndex = index;
        }
    });
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {

    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = galleryImages.length - 1;
    }

    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    document.getElementById("lightbox-img").src =
        galleryImages[currentIndex].src;
}

function filterImages(category) {

    let images = document.querySelectorAll(".image");

    images.forEach(image => {

        if (category === "all") {
            image.style.display = "block";
        }

        else if (image.classList.contains(category)) {
            image.style.display = "block";
        }

        else {
            image.style.display = "none";
        }
    });
}