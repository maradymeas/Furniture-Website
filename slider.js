{/* <script>
  const cards = document.querySelectorAll(".review-card");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  let index = 0;

  function showCard(i) {
    cards.forEach((card, idx) => {
      card.classList.toggle("active", idx === i);
    });
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + cards.length) % cards.length;
    showCard(index);
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % cards.length;
    showCard(index);
  });

  // Show the first card by default
  showCard(index);
</script> */}


const cards = document.querySelectorAll(".review-card");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
let index = 0;

function showCard(i) {
  cards.forEach((card, idx) => {
    card.classList.toggle("active", idx === i);
  });
}

prevBtn.addEventListener("click", () => {
  index = (index - 1 + cards.length) % cards.length;
  showCard(index);
});

nextBtn.addEventListener("click", () => {
  index = (index + 1) % cards.length;
  showCard(index);
});

showCard(index);



const stars = document.querySelectorAll('.star-input .star');
let selectedRating = 0;

stars.forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.getAttribute('data-value'));
    updateStarSelection(selectedRating);
  });
});

function updateStarSelection(rating) {
  stars.forEach(star => {
    const starValue = parseInt(star.getAttribute('data-value'));
    star.classList.toggle('selected', starValue <= rating);
  });
}

document.querySelector('.submit-review').addEventListener('click', () => {
  const comment = document.querySelector('.submit-review-box textarea').value;
  if (selectedRating === 0 || comment.trim() === "") {
    alert("Please select a star rating and write a comment.");
  } else {
    alert(`Thank you for your ${selectedRating}-star review!\n\n"${comment}"`);
    // Here you can send data to server if needed
  }
});



alert(`Thank you for your ${selectedRating}-star review!\n\n"${comment}"`);

// Reset form
selectedRating = 0;
updateStarSelection(0);
document.querySelector('.submit-review-box textarea').value = "";


