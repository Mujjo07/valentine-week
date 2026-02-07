// MUSIC
const music = document.getElementById("bgMusic");

// Envelope & Letter
function openEnvelope() {
    const envelope = document.querySelector(".envelope");
    const letter = document.querySelector(".letter") || document.querySelector(".letter-inside");

    if(envelope && letter){
        envelope.classList.add("open");
        letter.style.display = "block";
    }

    if(music){
        music.play();
        localStorage.setItem("musicPlaying", "true");
    }
}

// Toggle Music Button
function toggleMusic() {
    if(!music) return;
    if(music.paused){
        music.play();
        localStorage.setItem("musicPlaying","true");
    } else {
        music.pause();
        localStorage.setItem("musicPlaying","false");
    }
}

// Next Page Button
function nextPage(nextUrl){
    if(music){
        music.play();
        localStorage.setItem("musicPlaying","true");
    }
    if(nextUrl){
        window.location.href = nextUrl;
    }
}

// Auto-play music if user had it on before
document.addEventListener("DOMContentLoaded", () => {
    if(music && localStorage.getItem("musicPlaying") === "true"){
        music.play().catch(() => {});
    }
});

// Optional: For auto-slide images (Anniversary page)
function autoSlide(sliderClass){
    const slidesContainer = document.querySelector(sliderClass);
    if(!slidesContainer) return;
    const slides = slidesContainer.querySelectorAll(".slide");
    let index = 0;
    setInterval(() => {
        index = (index + 1) % slides.length;
        slidesContainer.style.transform = `translateX(-${index * 100}%)`;
    }, 3000);
}

// Call autoSlide on anniversary slider
document.addEventListener("DOMContentLoaded", () => {
    autoSlide(".slides");
});