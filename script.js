document.addEventListener("DOMContentLoaded", () => {
  // 1. Slideshow (07 រូបភាព)
  try {
    const sliderViewport = document.getElementById("sliderViewport");
    const slidesTrack = document.getElementById("slidesTrack");
    const slideItems = slidesTrack ? Array.from(slidesTrack.querySelectorAll(".slide-item")) : [];
    const slideCounter = document.getElementById("slideCounter");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const dotsContainer = document.getElementById("dotsContainer");
    const playPauseBtn = document.getElementById("playPauseBtn");

    let currentSlide = 0;
    let isPlaying = true;
    let slideTimer = null;

    function renderSlide(index) {
      if (!slidesTrack || slideItems.length === 0) return;
      currentSlide = (index + slideItems.length) % slideItems.length;
      slidesTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      slideItems.forEach((item, i) => {
        item.classList.toggle("is-active", i === currentSlide);
      });

      if (slideCounter) {
        const num = String(currentSlide + 1).padStart(2, "0");
        const total = String(slideItems.length).padStart(2, "0");
        slideCounter.textContent = `${num} / ${total}`;
      }

      if (dotsContainer) {
        Array.from(dotsContainer.children).forEach((dot, i) => {
          dot.classList.toggle("active", i === currentSlide);
        });
      }
    }

    function stopAutoSlide() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    function startAutoSlide() {
      stopAutoSlide();
      if (!isPlaying || slideItems.length <= 1) return;
      slideTimer = setInterval(() => {
        renderSlide(currentSlide + 1);
      }, 4000);
    }

    if (dotsContainer && slideItems.length > 0) {
      dotsContainer.innerHTML = "";
      slideItems.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", `ទៅកាន់ Slide ទី ${i + 1}`);
        dot.addEventListener("click", () => {
          renderSlide(i);
          startAutoSlide();
        });
        dotsContainer.appendChild(dot);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        renderSlide(currentSlide - 1);
        startAutoSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        renderSlide(currentSlide + 1);
        startAutoSlide();
      });
    }

    if (playPauseBtn) {
      playPauseBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;
        playPauseBtn.textContent = isPlaying ? "⏸ ផ្អាក Slide" : "▶ ចាក់ Slide";
        if (isPlaying) startAutoSlide();
        else stopAutoSlide();
      });
    }

    if (sliderViewport) {
      let startX = 0;
      sliderViewport.addEventListener("touchstart", (e) => {
        startX = e.changedTouches[0].screenX;
      }, { passive: true });

      sliderViewport.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].screenX - startX;
        if (Math.abs(diff) > 40) {
          renderSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
          startAutoSlide();
        }
      }, { passive: true });
    }

    renderSlide(0);
    startAutoSlide();
  } catch (err) {
    console.error("Slide error:", err);
  }

  // 2. ភ្លេងកំដរ (music/audio-1.mp3)
  try {
    const musicBtn = document.getElementById("musicBtn");
    const bgMusic = document.getElementById("bgMusic");

    if (musicBtn && bgMusic) {
      const syncMusicUi = () => {
        musicBtn.textContent = bgMusic.paused ? "🎵 បើកភ្លេង" : "🔇 បិទភ្លេង";
      };

      musicBtn.addEventListener("click", async () => {
        try {
          if (bgMusic.paused) {
            await bgMusic.play();
          } else {
            bgMusic.pause();
          }
          syncMusicUi();
        } catch (e) {
          console.error("Audio play error:", e);
          syncMusicUi();
        }
      });

      bgMusic.addEventListener("play", syncMusicUi);
      bgMusic.addEventListener("pause", syncMusicUi);
      syncMusicUi();
    }
  } catch (err) {
    console.error("Audio error:", err);
  }
});
