document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  const reviewQuote = document.getElementById("review-quote");
  const reviewAuthor = document.getElementById("review-author");
  const reviewProduct = document.getElementById("review-product");
  const reviewButtons = document.querySelectorAll(".review-nav");
  const newsletterForm = document.querySelector(".newsletter-form");

  const reviews = [
    {
      quote: "The right amount of spice.",
      author: "Angelina R.",
      product: "Organic Mountain High Chai",
    },
    {
      quote: "Incredibly refreshing over ice and perfect for a quick reset.",
      author: "Jacob K.",
      product: "Organic Matcha Mint",
    },
    {
      quote: "Clean energy, rich flavor, and a ritual I actually look forward to.",
      author: "Harrison G.",
      product: "Two Roots Golden Latte Mix",
    },
  ];

  let activeReviewIndex = 0;

  const revealOnScroll = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((element) => revealOnScroll.observe(element));

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "Close" : "Menu";
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
      });
    });
  }

  const renderReview = () => {
    const review = reviews[activeReviewIndex];
    if (!reviewQuote || !reviewAuthor || !reviewProduct) return;

    reviewQuote.textContent = `"${review.quote}"`;
    reviewAuthor.textContent = review.author;
    reviewProduct.textContent = review.product;
  };

  reviewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.direction === "next" ? 1 : -1;
      activeReviewIndex =
        (activeReviewIndex + direction + reviews.length) % reviews.length;
      renderReview();
    });
  });

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const submitButton = newsletterForm.querySelector("button");
      if (submitButton) {
        submitButton.textContent = "You're in";
      }
      newsletterForm.reset();
    });
  }

  renderReview();
});
