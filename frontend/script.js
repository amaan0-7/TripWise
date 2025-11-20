// Your existing functionalities
let menu = document.querySelector("#menu-bar");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  menu.classList.toggle("fa-times");
  navbar.classList.toggle("active");
};

let searchBtn = document.querySelector("#search-btn");
let searchBar = document.querySelector(".search-bar-container");

searchBtn.onclick = () => {
  searchBtn.classList.toggle("fa-times");
  searchBar.classList.toggle("active");
};

let loginForm = document.querySelector(".login-form-container");

document.querySelector("#login-btn").onclick = () => {
  loginForm.classList.add("active");
};

document.querySelector("#form-close").onclick = () => {
  loginForm.classList.remove("active");
};

window.onscroll = () => {
  menu.classList.remove("fa-times");
  navbar.classList.remove("active");
  searchBtn.classList.remove("fa-times");
  searchBar.classList.remove("active");
};

var swiper = new Swiper(".review-slider", {
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

var swiper2 = new Swiper(".brand-slider", {
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    450: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    991: { slidesPerView: 4 },
    1200: { slidesPerView: 5 },
  },
});

let videoBtns = document.querySelectorAll(".vid-btn");

videoBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".vid-btn.active").classList.remove("active");
    btn.classList.add("active");
    document.querySelector("#video-slider").src = btn.getAttribute("data-src");
  });
});

// ✅ Booking Form Submission
const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
      place: document.getElementById("place").value,
      guests: document.getElementById("guests").value,
      arrival: document.getElementById("arrival").value,
      leaving: document.getElementById("leaving").value,
    };

    fetch("http://localhost:5000/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || "Booking submitted!");
        bookingForm.reset();
      })
      .catch((err) => {
        alert("Failed to submit booking");
        console.error(err);
      });
  });
}

// ✅ Contact Form Submission
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
      name: document.getElementById("contact-name").value,
      email: document.getElementById("contact-email").value,
      number: document.getElementById("contact-number").value,
      subject: document.getElementById("contact-subject").value,
      message: document.getElementById("contact-message").value,
    };

    fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || "Message sent!");
        contactForm.reset();
      })
      .catch((err) => {
        alert("Failed to send message");
        console.error(err);
      });
  });
}
