// "Like" tugmasining elementlarini olish
const likeButton = document.getElementById("like-btn");
const likeCount = document.getElementById("like-count");

// "Like" tugmasini bosganda bajariladigan funksiya
let count = 0;

likeButton.addEventListener("click", () => {
  count++;
  likeCount.textContent = count;
});
