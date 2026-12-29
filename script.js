
/* =================================
   FIND HOPE AGAIN
   INTERACTIVE EXPERIENCE
================================= */


// GET HTML ELEMENTS

const opening = document.getElementById("opening");

const experience = document.getElementById("experience");

const enterButton = document.getElementById("enterButton");

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

const discovery = document.getElementById("discovery");

const detailText = document.getElementById("detailText");

const detailImage = document.getElementById("detailImage");

const closeDiscovery = document.getElementById("closeDiscovery");


// =================================
// 1. ENTER THE POEM
// =================================

enterButton.addEventListener("click", () => {

    opening.classList.add("hidden");

    experience.classList.remove("hidden");

    music.play().then(() => {

        musicButton.textContent = "♫ Sound On";

    }).catch(() => {

        musicButton.textContent = "♫ Sound Off";

    });

});


// =================================
// 2. BACKGROUND MUSIC
// =================================

musicButton.addEventListener("click", () => {

    if (music.paused) {

        music.play().then(() => {

            musicButton.textContent = "♫ Sound On";

        }).catch(() => {

            musicButton.textContent = "♫ Sound Off";

        });

    } else {

        music.pause();

        musicButton.textContent = "♫ Sound Off";

    }

});


// =================================
// 3. CLICKABLE POETIC WORDS
// =================================

const exploreWords = document.querySelectorAll(".explore");

exploreWords.forEach(word => {

    word.addEventListener("click", () => {

        // Show hidden meaning

        detailText.textContent = word.dataset.detail;


        // Get the image connected to the word

        const imagePath = word.dataset.image;


        if (imagePath) {

            detailImage.src = imagePath;

            detailImage.classList.add("visible");

        } else {

            detailImage.classList.remove("visible");

            detailImage.src = "";

        }


        // Display discovery panel

        discovery.classList.remove("hidden");


        // Smoothly move to discovery

        discovery.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    });

});


// =================================
// 4. CLOSE DISCOVERY PANEL
// =================================

closeDiscovery.addEventListener("click", () => {

    discovery.classList.add("hidden");

});

