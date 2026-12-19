
/* =========================================
   OUR STORY ISN'T OVER
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. MEMORY DATA
   Edit date, title, and message here.
========================================= */

const memories = [
    {
        image: "asset/images/nembak1.jpeg",
        extraImages: [
            "asset/images/nembak2.jpeg",
            "asset/images/nembak3.jpg",
            "asset/images/nembak4.jpg"
        ],
        date: "22 Desember 2024",
        title: "The Beginning of Us",
        message: "Kamu masih inget ngga, ketika pertama kalinya kita bergandeng tangan dan dilihat ibu-ibu di pasar Sukawati?"
    },

    {
        image: "asset/images/bioskop1.jpeg",
        extraImages: [
            "asset/images/bioskop2.jpg",
            "asset/images/bioskop3.jpg",
            "asset/images/bioskop4.jpg"
        ],
        date: "29 Desember 2024",
        title: "Our First Movie Date",
        message: "Movie Date pertama kita!, kamu masih inget apa nama film nya? (Modal Nekat), sesuai sama modalku menembak kamu"
    },

    {
        image: "asset/images/tahunbaru1.jpeg",
        extraImages: [
            "asset/images/tahunbaru2.jpeg"

        ],
        date: "1 Januari 2025",
        title: "New Year, New Us",
        message: "Masih ingatkah kamu momen indah kembang api dilangit malam yang mengawali tahun 2025, hari dimana aku bisa mengajak kamu bersama sampai larut malam"
    },

    {
        image: "asset/images/aquamarine1.jpg",
        extraImages: [
            "asset/images/aquamarine2.jpg",
            "asset/images/aquamarine3.JPG",
            "asset/images/aquamarine4.jpg"
        ],
        date: "29 Januari 2025",
        title: "Aquamarine Adventure",
        message: "Pengalaman yang bener-bener berbeda, Melihat keindahan paras wajahmu di antara kehidupan lautan"
    },

    {
        image: "asset/images/anniv1.jpeg",
        extraImages: [
            "asset/images/anniv2.jpeg",
            "asset/images/anniv3.jpg",
            "asset/images/anniv4.jpg"
        ],
        date: "29 Desember 2025",
        title: "Our 1st Anniversary",
        message: "Meskipun kita telat 7 hari dari Anniversary kita, tapi Aku tidak akan pernah lupa bahagiamu mendapat bunga pemberianku"
    },

    {
        image: "asset/images/idulfitri1.jpeg",
        extraImages: [
            "asset/images/idulfitri2.jpg",
            "asset/images/idulfitri3.jpg",
            "asset/images/idulfitri4.jpg"
        ],
        date: "21 Maret 2026",
        title: "A Special Day",
        message: "di hari Idul Fitri pun kita masih tetap bareng"
    },

    {
        image: "asset/images/gunung1.jpeg",
        extraImages: [
            "asset/images/gunung2.jpeg",
            "asset/images/gunung3.jpeg",
            "asset/images/gunung4.jpg"
        ],
        date: "23 Agustus 2026",
        title: "Mountain Date",
        message: "Ini hari dimana pengalaman pertama mendaki kamu sekaligus pengalaman pertama Mountain Date berdua, kuat kan aku ngangkat kamu di gunung?"
    }    
];


/* =========================================
   2. GLOBAL VARIABLES
========================================= */

let musicEnabled = false;
let videoOwnsAudio = false;
let currentPageId = "opening";

let backgroundMusic;
let musicButton;
let musicStatus;


/* =========================================
   3. OPENING LETTER
========================================= */

function openLetter() {
    const envelope = document.getElementById("envelopeButton");
    const letter = document.getElementById("openingLetter");

    envelope.classList.add("opened");

    // Aktifkan musik saat amplop diklik
    musicEnabled = true;
    playBackgroundMusic();

    setTimeout(() => {
        letter.classList.add("show");
    }, 500);

}


/* =========================================
   4. MUSIC CONTROLLER
========================================= */

function updateMusicUI() {
    if (!backgroundMusic || !musicButton || !musicStatus) return;

    const isPlaying = !backgroundMusic.paused;

    musicButton.classList.toggle("playing", isPlaying);

    musicButton.setAttribute(
        "aria-pressed",
        String(isPlaying)
    );

    musicButton.setAttribute(
        "aria-label",
        isPlaying ? "Pause music" : "Play music"
    );

    if (videoOwnsAudio) {
        musicStatus.textContent = "Paused for video";
    } else if (!musicEnabled) {
        musicStatus.textContent = "Music off";
    } else if (isPlaying) {
        musicStatus.textContent = "Now playing ♫";
    } else {
        musicStatus.textContent = "Tap to play ♫";
    }
}


async function playBackgroundMusic() {
    if (!backgroundMusic) return;

    // Jangan memutar musik ketika video sedang berjalan.
    if (!musicEnabled || videoOwnsAudio) {
        updateMusicUI();
        return;
    }

    try {
        await backgroundMusic.play();
    } catch (error) {
        console.warn("Musik belum bisa diputar:", error);
    }

    updateMusicUI();
}


function pauseBackgroundMusic() {
    if (backgroundMusic) {
        backgroundMusic.pause();
    }

    updateMusicUI();
}


async function toggleMusic() {
    if (!backgroundMusic) return;

    /*
       Gunakan status audio asli, bukan hanya
       variabel musicEnabled.

       Ini memperbaiki masalah klik pertama
       yang sebelumnya malah mematikan musik.
    */

    if (!backgroundMusic.paused) {
        musicEnabled = false;
        backgroundMusic.pause();
    } else {
        musicEnabled = true;

        if (!videoOwnsAudio) {
            await playBackgroundMusic();
        }
    }

    updateMusicUI();
}


/* =========================================
   5. VIDEO AUDIO CONTROL
========================================= */

function onVideoPlay() {
    videoOwnsAudio = true;

    pauseBackgroundMusic();
}


function onVideoEnded() {
    videoOwnsAudio = false;

    if (musicEnabled) {
        playBackgroundMusic();
    } else {
        updateMusicUI();
    }
}


function setupVideoAudio() {
    const videos = [
        document.getElementById("mainVideo"),
        document.getElementById("recapVideo")
    ];

    videos.forEach(video => {
        if (!video) return;

        video.addEventListener("play", onVideoPlay);
        video.addEventListener("ended", onVideoEnded);
    });
}


/* =========================================
   6. PAGE NAVIGATION
========================================= */

function stopVideo(videoId) {
    const video = document.getElementById(videoId);

    if (!video) return;

    if (!video.paused) {
        video.pause();
    }

    video.currentTime = 0;
}


function showPage(pageId) {
    const target = document.getElementById(pageId);

    if (!target) {
        console.error("Page tidak ditemukan:", pageId);
        return;
    }

    const previousPage = currentPageId;

    // Hentikan video ketika meninggalkan halamannya.
    if (previousPage === "cinematic" && pageId !== "cinematic") {
        stopVideo("mainVideo");
    }

    if (previousPage === "recap" && pageId !== "recap") {
        stopVideo("recapVideo");
    }

    // Lepaskan kontrol audio video jika pindah halaman.
    if (
        ["cinematic", "recap"].includes(previousPage) &&
        !["cinematic", "recap"].includes(pageId)
    ) {
        videoOwnsAudio = false;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    target.classList.add("active");

    currentPageId = pageId;

    closeMemory();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Jika pindah dari video melalui tombol skip,
    // musik kembali diputar jika sebelumnya aktif.
    if (
        ["cinematic", "recap"].includes(previousPage) &&
        !["cinematic", "recap"].includes(pageId)
    ) {
        if (musicEnabled) {
            playBackgroundMusic();
        } else {
            updateMusicUI();
        }
    } else {
        updateMusicUI();
    }
}


/* =========================================
   7. FIRST CINEMATIC VIDEO
========================================= */

async function openCinematic() {
    const video = document.getElementById("mainVideo");

    const continueButton =
        document.getElementById("continueButton");

    if (!video) {
        console.error("mainVideo tidak ditemukan!");
        return;
    }

    if (continueButton) {
        continueButton.hidden = true;
    }

    showPage("cinematic");

    // Video mengambil alih audio.
    videoOwnsAudio = true;
    pauseBackgroundMusic();

    video.currentTime = 0;

    try {
        await video.play();
    } catch (error) {
        videoOwnsAudio = false;

        if (musicEnabled) {
            playBackgroundMusic();
        }

        console.warn(
            "Video utama perlu diputar manual:",
            error
        );
    }
}


/* =========================================
   8. RECAP VIDEO
========================================= */

async function openRecap() {
    const video = document.getElementById("recapVideo");

    const continueButton =
        document.getElementById("recapContinueButton");

    if (!video) {
        console.error("recapVideo tidak ditemukan!");
        return;
    }

    if (continueButton) {
        continueButton.hidden = true;
    }

    /*
       Pindah ke halaman recap terlebih dahulu.
       Setelah itu, mulai video dari awal.
    */

    showPage("recap");

    videoOwnsAudio = true;
    pauseBackgroundMusic();

    video.currentTime = 0;

    try {
        await video.play();

        console.log("Recap berhasil diputar.");
    } catch (error) {
        videoOwnsAudio = false;

        if (musicEnabled) {
            playBackgroundMusic();
        }

        console.error(
            "Recap gagal autoplay. Silakan tekan Play:",
            error
        );
    }
}


/* =========================================
   9. RENDER MEMORY GALLERY
========================================= */

function renderMemories() {
    const gallery =
        document.getElementById("memoryGallery");

    if (!gallery) return;

    gallery.innerHTML = "";

    const isMobile =
        window.matchMedia("(max-width: 600px)").matches;

    const spacing = isMobile ? 165 : 205;

    gallery.style.minHeight =
        `${Math.max(500, memories.length * spacing + 80)}px`;

    memories.forEach((memory, index) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "memory-card";

        card.setAttribute(
            "aria-label",
            `Open memory: ${memory.title}`
        );

        card.style.top = `${index * spacing}px`;

        card.style.left =
            index % 2 === 0 ? "2%" : "50%";

        card.style.transform =
            `rotate(${index % 2 === 0 ? "-4deg" : "4deg"})`;

        card.style.zIndex = String(index + 1);

        // Polaroid paper.
        const paper = document.createElement("div");
        paper.className = "polaroid-paper";

        // Main photo.
        const photo = document.createElement("img");

        photo.className = "memory-photo";
        photo.src = memory.image;
        photo.alt = memory.title;
        photo.loading = "lazy";

        photo.onerror = () => {
            console.warn("Foto tidak ditemukan:", memory.image);
        };

        // Caption.
        const caption = document.createElement("span");

        caption.className = "polaroid-caption";
        caption.textContent = memory.title;

        paper.append(photo, caption);
        card.appendChild(paper);

        card.addEventListener("click", () => {
            openMemory(index);
        });

        gallery.appendChild(card);
    });
}


/* =========================================
   10. OPEN MEMORY POPUP
========================================= */

function openMemory(index) {
    const memory = memories[index];

    const modal =
        document.getElementById("memoryModal");

    const photoContainer =
        document.getElementById("popupPhotos");

    if (!memory || !modal || !photoContainer) return;

    photoContainer.innerHTML = "";

    const allPhotos = [
        memory.image,
        ...(memory.extraImages || [])
    ];

    allPhotos.forEach((path, i) => {
        const img = document.createElement("img");

        img.src = path;

        img.alt = `${memory.title}, photo ${i + 1}`;

        img.loading = "eager";

        img.onerror = () => {
            console.warn("Foto popup tidak ditemukan:", path);
        };

        photoContainer.appendChild(img);
    });

    document.getElementById("memoryDate").textContent =
        memory.date;

    document.getElementById("memoryTitle").textContent =
        memory.title;

    document.getElementById("memoryText").textContent =
        memory.message;

    const note = document.querySelector(".memory-note");

    if (note) {
        note.classList.remove("note-left", "note-right");

        void note.offsetWidth;

        note.classList.add(
            index % 2 === 0 ? "note-left" : "note-right"
        );
    }

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}


/* =========================================
   11. CLOSE MEMORY POPUP
========================================= */

function closeMemory() {
    const modal =
        document.getElementById("memoryModal");

    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}


function closeMemoryOutside(event) {
    if (event.target.id === "memoryModal") {
        closeMemory();
    }
}


/* =========================================
   12. YES CELEBRATION
========================================= */


function createHeartParticles() {
    const container =
        document.getElementById("heartParticles");

    if (!container) return;

    container.innerHTML = "";

    const hearts = [
        "❤️", "💕", "💗", "💖",
        "💘", "💝", "♥️", "💞"
    ];

    // Membuat 55 hati besar yang terus melayang.
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement("span");

        particle.className = "heart-particle";

        particle.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        particle.style.setProperty(
            "--left",
            `${Math.random() * 100}%`
        );

        particle.style.setProperty(
            "--size",
            `${65 + Math.random() * 80}px`
        );

        particle.style.setProperty(
            "--duration",
            `${7 + Math.random() * 10}s`
        );

        particle.style.setProperty(
            "--delay",
            `${Math.random() * -17}s`
        );

        container.appendChild(particle);
    }
}



function answerYes() {
    const message =
        document.getElementById("answerMessage");

    const celebration =
        document.getElementById("yesCelebration");

    if (message) {
        message.textContent =
            "Thank you for being open to this. I want us to take things slowly and build something better, together. ♡";
    }

    if (!celebration) return;

    createHeartParticles();

    celebration.classList.add("active");

    celebration.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}


function closeCelebration() {
    const celebration =
        document.getElementById("yesCelebration");

    if (!celebration) return;

    celebration.classList.remove("active");

    celebration.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}


/* =========================================
   13. NO / NEED MORE TIME
========================================= */

function answerNo() {
    const message =
        document.getElementById("answerMessage");

    if (!message) return;

    message.textContent =
        "It's okay. Take the time you need. I respect your feelings and your decision. 🤍";
}


/* =========================================
   14. INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    // Get music elements.
    backgroundMusic =
        document.getElementById("backgroundMusic");

    musicButton =
        document.getElementById("musicToggle");

    musicStatus =
        document.getElementById("musicStatus");


    // Music button: one listener only.
    if (musicButton) {
        musicButton.addEventListener("click", toggleMusic);
    }


    // Update UI when audio actually starts or stops.
    if (backgroundMusic) {
        backgroundMusic.addEventListener("play", updateMusicUI);
        backgroundMusic.addEventListener("pause", updateMusicUI);
    }


    // Connect video audio controls.
    setupVideoAudio();


    // Render scrapbook gallery.
    renderMemories();


    // Main video: show continue button after it ends.
    const mainVideo =
        document.getElementById("mainVideo");

    const continueButton =
        document.getElementById("continueButton");

    if (mainVideo && continueButton) {
        mainVideo.addEventListener("ended", function() {
            continueButton.hidden = false;
        });
    }


    // Recap video: show letter button after it ends.
    const recapVideo =
        document.getElementById("recapVideo");

    const recapContinueButton =
        document.getElementById("recapContinueButton");

    if (recapVideo && recapContinueButton) {
        recapVideo.addEventListener("ended", function() {
            recapContinueButton.hidden = false;
        });
    }


    // Escape key closes popup and celebration.
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeMemory();
            closeCelebration();
        }
    });


    // Start with music off. User can enable it with one click.
    musicEnabled = false;
    videoOwnsAudio = false;

    updateMusicUI();

    console.log("Our Story Isn't Over — Ready ❤️");
});
