const cardContainer = document.getElementById("card-container");
const summary = document.getElementById("summary");
const likeCount = document.getElementById("like-count");
const likedCats = document.getElementById("liked-cats");
const restartBtn = document.getElementById("restart-btn");
const dislikedCats = document.getElementById("disliked-cats");
const dislikeCount = document.getElementById("disliked-count");



let cats = [];
let liked = [];
let disliked = [];
let swipedCount = 0;

// Fetch 10 random cat images from Cataas
async function fetchCats() {
  
  for (let i = 0; i < 12; i++) {
    cats.push(`https://cataas.com/cat?unique=${Date.now() + i}`);
  }
  renderCards();

}


function renderCards() {
   cats.slice().reverse().forEach(url => { 
    const card = document.createElement("div");
    card.className = "cat-card";
    card.style.backgroundImage = `url(${url})`;
    cardContainer.appendChild(card);

    const hammer = new Hammer(card);
    hammer.on("swipeleft swiperight", ev => {
      card.style.transition = "transform 0.3s ease, opacity 0.8s ease";
      card.style.opacity = "0";

     const feedback = document.createElement("img");
      feedback.className = "afterswiper";

      if (ev.type === "swiperight") {
        liked.push(url);
        card.style.transform = "translateX(100%) rotate(15deg)";
        feedback.src = "heart.png";

      } else {
        disliked.push(url);
        card.style.transform = "translateX(-100%) rotate(-15deg)";
         feedback.src = "sadcat1.webp";

      }
      card.appendChild(feedback);

      card.addEventListener("transitionend", () => {
    card.remove();
      swipedCount++;

    // After card is removed, check if all cards are gone
    if (swipedCount === cats.length) {
          showSummary();
        }
  }, { once: true }); 
    });
  });
}

function showSummary() {
  likeCount.innerText = liked.length;
  dislikeCount.innerText = disliked.length;
likedCats.innerHTML = ""; // Clear any previous images
dislikedCats.innerHTML = "";
 liked.forEach(url => {
    const img = document.createElement("img");
    img.src = url;
    likedCats.appendChild(img);
  });

  disliked.forEach(url => {
    const img = document.createElement("img");
    img.src = url;
    dislikedCats.appendChild(img);
  });

  summary.classList.remove("hidden");
}

document.getElementById("toggle-liked").addEventListener("click", () => {
  document.getElementById("liked-cats-container").classList.toggle("hidden");
});

document.getElementById("toggle-disliked").addEventListener("click", () => {
  document.getElementById("disliked-cats-container").classList.toggle("hidden");
});

restartBtn.addEventListener("click", () => {
  // Reset everything
  cats = [];
  liked = [];
  disliked = [];
  swipedCount = 0;
  likeCount.innerText = 0;
dislikeCount.innerText = 0;

  likedCats.innerHTML = "";
  dislikedCats.innerHTML = "";
  cardContainer.innerHTML = "";

  fetchCats();
});

fetchCats();
