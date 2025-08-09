const cardContainer = document.getElementById("card-container");
const summary = document.getElementById("summary");
const likeCount = document.getElementById("like-count");
const likedCats = document.getElementById("liked-cats");
const spinner = document.getElementById("loading-spinner");
const restartBtn = document.getElementById("restart-button");
const tagSelect = document.getElementById("cat-tag");

let cats = [];
let liked = [];

async function fetchCats() {
  spinner.classList.remove("hidden");
  cats = [];
  liked = [];
  likedCats.innerHTML = '';
  cardContainer.innerHTML = '';
  summary.classList.add("hidden");

  const tag = tagSelect.value;

  for (let i = 0; i < 10; i++) {
    const base = tag ? `https://cataas.com/cat/${tag}` : `https://cataas.com/cat`;
    const url = `${base}?unique=${Date.now() + i}`;
    cats.push(url);
  }

  renderCards();
  spinner.classList.add("hidden");
}

function renderCards() {
  cats.slice().reverse().forEach(url => {
    const card = document.createElement("div");
    card.className = "cat-card";
    card.style.backgroundImage = `url(${url})`;
    cardContainer.appendChild(card);
    addSwipeListeners(card, url);
  });
}

function addSwipeListeners(card, url) {
  let startX = 0;
  let isDragging = false;

  card.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  });

  card.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - startX;
    card.style.transform = `translateX(${deltaX}px) rotate(${deltaX * 0.05}deg)`;
  });

  card.addEventListener("touchend", (e) => {
    isDragging = false;
    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - startX;

    if (deltaX > 100) {
      // Swipe Right (Like)
      card.style.transition = "transform 0.3s ease, opacity 0.3s ease";
      card.style.transform = "translateX(100%) rotate(20deg)";
      card.style.opacity = "0";
      liked.push(url);
    } else if (deltaX < -100) {
      // Swipe Left (Dislike)
      card.style.transition = "transform 0.3s ease, opacity 0.3s ease";
      card.style.transform = "translateX(-100%) rotate(-20deg)";
      card.style.opacity = "0";
    } else {
      // Snap back
      card.style.transition = "transform 0.3s ease";
      card.style.transform = "translateX(0)";
      return;
    }

    // Remove card after swipe
    setTimeout(() => {
      card.remove();
      if (cardContainer.children.length === 0) {
        showSummary();
      }
    }, 300);
  });
}

function showSummary() {
  likeCount.innerText = liked.length;
  liked.forEach(url => {
    const img = document.createElement("img");
    img.src = url;
    likedCats.appendChild(img);
  });
  summary.classList.remove("hidden");
}

// Restart button
restartBtn.addEventListener("click", () => {
  fetchCats();
});

// Tag filter change
tagSelect.addEventListener("change", fetchCats);

// Initial load
fetchCats();
